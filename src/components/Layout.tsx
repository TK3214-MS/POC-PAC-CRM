import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { 
  Home, 
  Building2, 
  Users, 
  Briefcase, 
  FileText, 
  Calendar, 
  TrendingUp,
  Settings,
  BarChart3
} from 'lucide-react';
import { usePowerApps } from '../PowerProvider';
import { CopilotChatSidebar } from './CopilotChatSidebar';
import logoImage from '../assets/logo.png';
import copilotImage from '../assets/Copilot.jpeg';
import './Layout.css';

export default function Layout() {
  const location = useLocation();
  const { currentUser, isPowerApps, isInitialized } = usePowerApps();
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  // 名前からイニシャルを取得する関数
  const getUserInitials = (name: string): string => {
    if (!name) return '?';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  // デバッグ用 - 詳細情報を表示
  console.log('🔍 Layout - User Info Detail:', { 
    currentUser, 
    isPowerApps, 
    isInitialized,
    displayName: currentUser?.displayName,
    email: currentUser?.email,
    initials: currentUser ? getUserInitials(currentUser.displayName) : null,
    hasCurrentUser: !!currentUser
  });

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('dashboard')) return 'ダッシュボード';
    if (path.includes('accounts')) return '顧客管理';
    if (path.includes('contacts')) return '取引先担当者';
    if (path.includes('opportunities')) return '営業案件';
    if (path.includes('quotes')) return '見積・契約';
    if (path.includes('activities')) return '活動';
    if (path.includes('forecast')) return '売上予測';
    if (path.includes('reports')) return 'レポート';
    if (path.includes('settings')) return '設定';
    return 'CRM';
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={logoImage} alt="CRM Logo" className="sidebar-logo" />
        </div>
        
        <nav className="sidebar-nav">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Home size={20} />
            <span>ダッシュボード</span>
          </NavLink>
          
          <NavLink 
            to="/accounts" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Building2 size={20} />
            <span>顧客</span>
          </NavLink>

          <NavLink 
            to="/contacts" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Users size={20} />
            <span>取引先担当者</span>
          </NavLink>

          <NavLink 
            to="/opportunities" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Briefcase size={20} />
            <span>営業案件</span>
          </NavLink>

          <NavLink 
            to="/quotes" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <FileText size={20} />
            <span>見積・契約</span>
          </NavLink>

          <NavLink 
            to="/activities" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Calendar size={20} />
            <span>活動</span>
          </NavLink>

          <NavLink 
            to="/forecast" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <TrendingUp size={20} />
            <span>売上予測</span>
          </NavLink>

          <NavLink 
            to="/reports" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <BarChart3 size={20} />
            <span>レポート</span>
          </NavLink>

          <div className="nav-separator"></div>

          <NavLink 
            to="/settings" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Settings size={20} />
            <span>設定</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          {currentUser && (
            <div className="user-info">
              <div className="user-avatar">
                {getUserInitials(currentUser.displayName)}
              </div>
              <div className="user-details">
                <div className="user-name">{currentUser.displayName}</div>
                <div className="user-role">
                  {isPowerApps ? 'Power Apps' : 'ローカル開発'}
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <h2 className="page-title">{getPageTitle()}</h2>
          
          <div className="header-actions">
            {/* Copilot アイコン */}
            <button 
              className="copilot-header-button"
              onClick={() => setIsCopilotOpen(true)}
              title="Copilot アシスタント"
            >
              <img 
                src={copilotImage} 
                alt="Copilot" 
                className="copilot-header-icon"
              />
            </button>

            {/* ユーザー情報 */}
            {currentUser && (
              <div className="header-user-info">
                <div className="header-user-avatar">
                  {getUserInitials(currentUser.displayName)}
                </div>
                <div className="header-user-details">
                  <div className="header-user-name">{currentUser.displayName}</div>
                  <div className="header-user-email">{currentUser.email || (isPowerApps ? 'Power Apps ユーザー' : 'ローカル開発')}</div>
                </div>
              </div>
            )}
          </div>
        </header>
        
        <div className="page-container">
          <Outlet />
        </div>
      </main>

      {/* Copilot チャットサイドバー */}
      <CopilotChatSidebar 
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
      />
    </div>
  );
}
