import { BarChart3, Download, Calendar, TrendingUp } from 'lucide-react';
import '../pages/Dashboard.css';

interface Report {
  id: string;
  name: string;
  description: string;
  category: string;
  lastRun: string;
  icon: React.ReactNode;
}

const reports: Report[] = [
  {
    id: '1',
    name: '月次売上レポート',
    description: '月次の売上実績と予測を比較分析',
    category: '売上分析',
    lastRun: '2026-01-28',
    icon: <TrendingUp size={24} />,
  },
  {
    id: '2',
    name: '顧客別取引履歴',
    description: '顧客ごとの取引金額と活動履歴',
    category: '顧客分析',
    lastRun: '2026-01-27',
    icon: <BarChart3 size={24} />,
  },
  {
    id: '3',
    name: '案件進捗レポート',
    description: 'ステージ別の案件状況と成約率',
    category: '営業分析',
    lastRun: '2026-01-28',
    icon: <Calendar size={24} />,
  },
  {
    id: '4',
    name: '活動レポート',
    description: '営業活動の種類別集計と分析',
    category: '活動分析',
    lastRun: '2026-01-26',
    icon: <BarChart3 size={24} />,
  },
  {
    id: '5',
    name: '四半期業績サマリー',
    description: 'Q1の総合的な業績評価',
    category: '経営分析',
    lastRun: '2026-01-25',
    icon: <TrendingUp size={24} />,
  },
  {
    id: '6',
    name: '担当者別パフォーマンス',
    description: '営業担当者ごとの成績評価',
    category: '人事分析',
    lastRun: '2026-01-24',
    icon: <BarChart3 size={24} />,
  },
];

export default function Reports() {
  return (
    <div className="dashboard">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>レポート</h2>
        <button className="btn btn-primary">
          <BarChart3 size={18} />
          新規レポートを作成
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {reports.map(report => (
          <div key={report.id} className="kpi-card" style={{ cursor: 'pointer', transition: 'all 0.2s' }}>
            <div className="kpi-header">
              <div className="kpi-icon blue">
                {report.icon}
              </div>
              <span className="kpi-title">{report.category}</span>
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem', marginTop: '1rem' }}>
              {report.name}
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#605e5c', marginBottom: '1rem', lineHeight: 1.5 }}>
              {report.description}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #edebe9' }}>
              <span style={{ fontSize: '0.75rem', color: '#605e5c' }}>
                最終実行: {report.lastRun}
              </span>
              <button className="btn btn-secondary" style={{ padding: '0.375rem 0.75rem', fontSize: '0.8125rem' }}>
                <Download size={14} />
                <span style={{ marginLeft: '0.25rem' }}>実行</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
