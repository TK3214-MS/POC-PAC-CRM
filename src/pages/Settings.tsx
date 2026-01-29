import { Settings as SettingsIcon, User, Bell, Shield, Globe, Database } from 'lucide-react';
import '../pages/Dashboard.css';

export default function Settings() {
  return (
    <div className="dashboard">
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>設定</h2>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {/* ユーザー設定 */}
        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon blue">
              <User size={24} />
            </div>
            <span className="kpi-title">ユーザープロフィール</span>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <label style={{ fontWeight: 500, color: '#323130' }}>表示名</label>
              <input type="text" defaultValue="Developer (Local Mode)" style={{ padding: '0.5rem', border: '1px solid #c8c6c4', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <label style={{ fontWeight: 500, color: '#323130' }}>メールアドレス</label>
              <input type="email" defaultValue="developer@example.com" style={{ padding: '0.5rem', border: '1px solid #c8c6c4', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <label style={{ fontWeight: 500, color: '#323130' }}>タイムゾーン</label>
              <select style={{ padding: '0.5rem', border: '1px solid #c8c6c4', borderRadius: '4px' }}>
                <option>Asia/Tokyo (UTC+9)</option>
                <option>America/New_York (UTC-5)</option>
                <option>Europe/London (UTC+0)</option>
              </select>
            </div>
            <button className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              保存
            </button>
          </div>
        </div>

        {/* 通知設定 */}
        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon green">
              <Bell size={24} />
            </div>
            <span className="kpi-title">通知設定</span>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0.75rem', borderBottom: '1px solid #edebe9' }}>
              <div>
                <div style={{ fontWeight: 500, color: '#323130' }}>新規案件の通知</div>
                <div style={{ fontSize: '0.875rem', color: '#605e5c' }}>新しい営業案件が作成されたときに通知を受け取る</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0.75rem', borderBottom: '1px solid #edebe9' }}>
              <div>
                <div style={{ fontWeight: 500, color: '#323130' }}>活動のリマインダー</div>
                <div style={{ fontSize: '0.875rem', color: '#605e5c' }}>予定されている活動の15分前に通知</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem' }}>
              <div>
                <div style={{ fontWeight: 500, color: '#323130' }}>週次レポート</div>
                <div style={{ fontSize: '0.875rem', color: '#605e5c' }}>毎週月曜日に週次サマリーを受け取る</div>
              </div>
              <input type="checkbox" style={{ width: '20px', height: '20px' }} />
            </div>
          </div>
        </div>

        {/* セキュリティ設定 */}
        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon orange">
              <Shield size={24} />
            </div>
            <span className="kpi-title">セキュリティ</span>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <button className="btn btn-secondary" style={{ marginRight: '0.75rem', marginBottom: '0.75rem' }}>
              パスワード変更
            </button>
            <button className="btn btn-secondary" style={{ marginBottom: '0.75rem' }}>
              2要素認証を設定
            </button>
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f3f2f1', borderRadius: '4px' }}>
              <div style={{ fontSize: '0.875rem', color: '#323130' }}>
                最終ログイン: 2026-01-28 09:30 (Tokyo)
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* 言語設定 */}
          <div className="kpi-card">
            <div className="kpi-header">
              <div className="kpi-icon purple">
                <Globe size={24} />
              </div>
              <span className="kpi-title">言語・地域</span>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <select style={{ width: '100%', padding: '0.5rem', border: '1px solid #c8c6c4', borderRadius: '4px', marginBottom: '0.75rem' }}>
                <option>日本語</option>
                <option>English</option>
                <option>中文</option>
              </select>
              <button className="btn btn-primary">
                適用
              </button>
            </div>
          </div>

          {/* データ管理 */}
          <div className="kpi-card">
            <div className="kpi-header">
              <div className="kpi-icon blue">
                <Database size={24} />
              </div>
              <span className="kpi-title">データ管理</span>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <button className="btn btn-secondary" style={{ width: '100%', marginBottom: '0.5rem' }}>
                データをエクスポート
              </button>
              <button className="btn btn-secondary" style={{ width: '100%' }}>
                キャッシュをクリア
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
