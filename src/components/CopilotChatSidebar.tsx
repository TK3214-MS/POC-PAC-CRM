import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { usePowerContext } from '../PowerProvider';
import './CopilotChatSidebar.css';

interface CopilotChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CopilotChatSidebar = ({ isOpen, onClose }: CopilotChatSidebarProps) => {
  const { user, isInitialized } = usePowerContext();
  const [iframeUrl, setIframeUrl] = useState<string>('');


  // Copilot Studio iframe URL を環境変数から取得
  useEffect(() => {
    if (!isOpen) return;
    
    // Power Apps SDK の初期化を待つ
    if (!isInitialized) {
      console.log('⏳ Waiting for Power Apps SDK initialization...');
      return;
    }

    // 接続文字列を iframe URL として使用
    const connectionString = import.meta.env.VITE_COPILOT_CONNECTION_STRING || '';
    
    console.log('🔌 Copilot Studio iframe を初期化中...', { 
      iframeUrl: connectionString,
      user: user?.displayName 
    });

    // iframe URL として直接使用
    setIframeUrl(connectionString);
    
  }, [isOpen, isInitialized, user]);

  if (!isOpen) return null;

  // デバッグログ
  console.log('🎨 Rendering sidebar with classes:', {
    overlayClass: `copilot-sidebar-overlay ${isOpen ? 'open' : ''}`,
    sidebarClass: `copilot-sidebar ${isOpen ? 'open' : ''}`,
    isOpen,
    iframeUrl
  });

  return (
    <div className={`copilot-sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className={`copilot-sidebar ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
        {/* 閉じるボタン (iframe 上部に配置) */}
        <button 
          onClick={onClose}
          className="copilot-close-button-minimal"
          aria-label="Close"
          title="閉じる"
        >
          <X size={20} />
        </button>

        {/* Copilot Studio iframe (フル画面) */}
        <div className="copilot-iframe-container-fullscreen">
          {iframeUrl ? (
            <iframe
              src={iframeUrl}
              title="Copilot Studio Chat"
              className="copilot-iframe"
              allow="microphone"
            />
          ) : (
            <div className="copilot-loading">
              <p>Copilot を読み込み中...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
