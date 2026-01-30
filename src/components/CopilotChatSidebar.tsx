import { useEffect, useState } from 'react';
import { X, MessageSquare, TrendingUp, Shield, Layout } from 'lucide-react';
import { usePowerContext } from '../PowerProvider';
import './CopilotChatSidebar.css';

interface CopilotChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SuggestedAction {
  icon: React.ReactNode;
  label: string;
  prompt: string;
  description: string;
}

const SUGGESTED_ACTIONS: SuggestedAction[] = [
  {
    icon: <MessageSquare size={20} />,
    label: '総合レビュー',
    prompt: '総合的なレビューを実施',
    description: '4つの専門家視点で包括的にレビュー'
  },
  {
    icon: <Layout size={20} />,
    label: 'アーキテクチャ',
    prompt: 'アーキテクチャレビュー',
    description: '設計パターンとコード品質を分析'
  },
  {
    icon: <Shield size={20} />,
    label: 'セキュリティ',
    prompt: 'セキュリティアドバイザリ',
    description: '脆弱性と認証/認可をチェック'
  },
  {
    icon: <TrendingUp size={20} />,
    label: 'UI/UX',
    prompt: 'UI/UXアドバイザリ',
    description: 'アクセシビリティと使いやすさを評価'
  }
];

export const CopilotChatSidebar = ({ isOpen, onClose }: CopilotChatSidebarProps) => {
  const { user, isInitialized } = usePowerContext();
  const [iframeUrl, setIframeUrl] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showSuggestedActions, setShowSuggestedActions] = useState<boolean>(true);


  // Copilot Studio iframe URL を環境変数から取得
  useEffect(() => {
    if (!isOpen) return;
    
    // エラーをリセット
    setError(null);
    
    // Power Apps SDK の初期化を待つ
    if (!isInitialized) {
      console.log('⏳ Waiting for Power Apps SDK initialization...');
      return;
    }

    try {
      // 接続文字列を iframe URL として使用
      const connectionString = import.meta.env.VITE_COPILOT_CONNECTION_STRING || '';
      
      if (!connectionString) {
        throw new Error('VITE_COPILOT_CONNECTION_STRING が設定されていません');
      }
      
      console.log('🔌 Copilot Studio iframe を初期化中...', { 
        iframeUrl: connectionString,
        user: user?.displayName 
      });

      // iframe URL として直接使用
      
      // サイドバーが開かれたら Suggested Actions を表示
      setShowSuggestedActions(true);
      setIframeUrl(connectionString);
    } catch (err) {
      console.error('❌ Copilot Studio 初期化エラー:', err);
      setError(err instanceof Error ? err.message : '不明なエラーが発生しました');
    }
    
  }, [isOpen, isInitialized, user]);

  const handleSuggestedActionClick = (action: SuggestedAction) => {
    try {
      // iframe に postMessage でプロンプトを送信（Copilot Studio が対応している場合）
      const iframe = document.querySelector('.copilot-iframe') as HTMLIFrameElement;
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({
          type: 'USER_MESSAGE',
          text: action.prompt
        }, '*');
      }
      
      // Suggested Actions を非表示
      setShowSuggestedActions(false);
      
      console.log('📤 Suggested action selected:', action.prompt);
    } catch (err) {
      console.error('❌ Suggested action エラー:', err);
      setError('アクションの実行中にエラーが発生しました');
    }
  };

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

        {/* Suggested Actions（初回表示） */}
        {showSuggestedActions && (
          <div className="suggested-actions-overlay">
            <div className="suggested-actions-container">
              <h3 className="suggested-actions-title">どうされましたか？</h3>
              <p className="suggested-actions-subtitle">PAC Agentがプロジェクトの改善をサポートします</p>
              
              <div className="suggested-actions-grid">
                {SUGGESTED_ACTIONS.map((action, index) => (
                  <button
                    key={index}
                    className="suggested-action-button"
                    onClick={() => handleSuggestedActionClick(action)}
                  >
                    <div className="action-icon">{action.icon}</div>
                    <div className="action-content">
                      <div className="action-label">{action.label}</div>
                      <div className="action-description">{action.description}</div>
                    </div>
                  </button>
                ))}
              </div>
              
              <button 
                className="dismiss-suggested-actions"
                onClick={() => setShowSuggestedActions(false)}
              >
                チャットを開始
              </button>
            </div>
          </div>
        )}

        {/* Copilot Studio iframe (フル画面) */}
        <div className="copilot-iframe-container-fullscreen">
          {error ? (
            <div className="copilot-error">
              <p className="error-message">⚠️ {error}</p>
              <button onClick={onClose} className="error-close-button">閉じる</button>
            </div>
          ) : iframeUrl ? (
            <iframe
              src={iframeUrl}
              title="Copilot Studio Chat"
              className="copilot-iframe"
              allow="microphone"
              onError={() => {
                console.error('❌ iframe ロードエラー');
                setError('Copilot Studio の読み込みに失敗しました');
              }}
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
