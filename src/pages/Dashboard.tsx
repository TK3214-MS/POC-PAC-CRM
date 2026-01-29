import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  MessageSquare, 
  Calendar, 
  TrendingUp,
  FileText,
  DollarSign,
  Users,
  Target,
  AlertCircle,
  TrendingDown,
  Clock,
  CheckCircle2,
  Briefcase
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { accountRepository, communicationHistoryRepository } from '../services/repository';
import { Account, CommunicationHistory, DashboardKPI } from '../types';
import { format } from 'date-fns';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [kpi, setKpi] = useState<DashboardKPI>({
    totalAccounts: 0,
    totalCommunications: 0,
    thisMonthCommunications: 0,
    recentMeetings: 0,
  });
  const [recentCommunications, setRecentCommunications] = useState<CommunicationHistory[]>([]);
  const [loading, setLoading] = useState(true);

  // 拡張KPI
  const [extendedKpi, setExtendedKpi] = useState({
    totalRevenue: 45800000,
    monthlyRevenue: 8900000,
    activeOpportunities: 12,
    conversionRate: 67.5,
    averageDealSize: 3800000,
    totalContacts: 48,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [accounts, communications] = await Promise.all([
        accountRepository.getAll(),
        communicationHistoryRepository.getAll(),
      ]);

      // KPIの計算
      const now = new Date();
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      const thisMonthComms = communications.filter(
        comm => new Date(comm.createdOn) >= thisMonthStart
      );
      
      const recentMeetingCount = communications.filter(
        comm => comm.meetingDate && new Date(comm.meetingDate) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length;

      setKpi({
        totalAccounts: accounts.length,
        totalCommunications: communications.length,
        thisMonthCommunications: thisMonthComms.length,
        recentMeetings: recentMeetingCount,
      });

      // 最新のコミュニケーション履歴を取得
      const sorted = [...communications].sort(
        (a, b) => new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime()
      );
      setRecentCommunications(sorted.slice(0, 5));

    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // グラフ用データ - 月別売上推移
  const revenueChartData = [
    { month: '8月', 売上: 6200000, 目標: 7000000 },
    { month: '9月', 売上: 7500000, 目標: 7000000 },
    { month: '10月', 売上: 8100000, 目標: 8000000 },
    { month: '11月', 売上: 9200000, 目標: 8500000 },
    { month: '12月', 売上: 10900000, 目標: 10000000 },
    { month: '1月', 売上: 8900000, 目標: 9000000 },
  ];

  // 案件ステージ別分布
  const opportunityStageData = [
    { name: '提案', value: 15, color: '#0078d4' },
    { name: '商談', value: 25, color: '#00bcf2' },
    { name: '見積提示', value: 35, color: '#107c10' },
    { name: 'クロージング', value: 25, color: '#ca5010' },
  ];

  // 業種別売上
  const industrySalesData = [
    { industry: '製造業', amount: 15200000 },
    { industry: '金融', amount: 12800000 },
    { industry: '小売', amount: 8900000 },
    { industry: 'IT', amount: 6500000 },
    { industry: '医療', amount: 2400000 },
  ];

  // 活動実績推移
  const activityTrendData = [
    { week: 'W1', 面談: 8, 電話: 15, メール: 32 },
    { week: 'W2', 面談: 6, 電話: 18, メール: 28 },
    { week: 'W3', 面談: 10, 電話: 12, メール: 35 },
    { week: 'W4', 面談: 12, 電話: 20, メール: 40 },
  ];

  // 重要アラート
  const alerts = [
    { id: 1, type: 'warning', message: 'コンテキスト社：3週間連絡なし', icon: AlertCircle, color: '#ca5010' },
    { id: 2, type: 'info', message: 'ファブリカム社：契約更新期限が近づいています', icon: Clock, color: '#0078d4' },
    { id: 3, type: 'success', message: 'アドベンチャーワークス社：商談成立', icon: CheckCircle2, color: '#107c10' },
  ];

  // トップパフォーマー（顧客）
  const topAccounts = [
    { name: 'コンテキスト株式会社', revenue: 15200000, deals: 5, trend: 'up' },
    { name: 'ファブリカム', revenue: 12800000, deals: 3, trend: 'up' },
    { name: 'アドベンチャーワークス', revenue: 8900000, deals: 4, trend: 'down' },
  ];

  const formatCurrency = (value: number) => {
    return `¥${(value / 1000000).toFixed(1)}M`;
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'yyyy/MM/dd HH:mm');
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return <div className="loading">読み込み中...</div>;
  }

  return (
    <div className="dashboard">
      {/* アラートバー */}
      <div className="alerts-bar">
        {alerts.map(alert => {
          const Icon = alert.icon;
          return (
            <div key={alert.id} className="alert-item" style={{ borderLeftColor: alert.color }}>
              <Icon size={16} style={{ color: alert.color }} />
              <span>{alert.message}</span>
            </div>
          );
        })}
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon blue">
              <Building2 size={24} />
            </div>
            <span className="kpi-title">総顧客数</span>
          </div>
          <div className="kpi-value">{kpi.totalAccounts}</div>
          <div className="kpi-subtitle">登録済み顧客</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon green">
              <DollarSign size={24} />
            </div>
            <span className="kpi-title">今月の売上</span>
          </div>
          <div className="kpi-value">{formatCurrency(extendedKpi.monthlyRevenue)}</div>
          <div className="kpi-subtitle kpi-trend-up">+12.5% 前月比</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon orange">
              <Briefcase size={24} />
            </div>
            <span className="kpi-title">進行中の案件</span>
          </div>
          <div className="kpi-value">{extendedKpi.activeOpportunities}</div>
          <div className="kpi-subtitle">総額 {formatCurrency(extendedKpi.totalRevenue)}</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon purple">
              <Target size={24} />
            </div>
            <span className="kpi-title">成約率</span>
          </div>
          <div className="kpi-value">{extendedKpi.conversionRate}%</div>
          <div className="kpi-subtitle kpi-trend-up">+5.2pt 前月比</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon teal">
              <MessageSquare size={24} />
            </div>
            <span className="kpi-title">今月のコミュニケーション</span>
          </div>
          <div className="kpi-value">{kpi.thisMonthCommunications}</div>
          <div className="kpi-subtitle">過去7日: {kpi.recentMeetings}件</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon pink">
              <Users size={24} />
            </div>
            <span className="kpi-title">取引先担当者</span>
          </div>
          <div className="kpi-value">{extendedKpi.totalContacts}</div>
          <div className="kpi-subtitle">アクティブ</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon indigo">
              <TrendingUp size={24} />
            </div>
            <span className="kpi-title">平均案件金額</span>
          </div>
          <div className="kpi-value">{formatCurrency(extendedKpi.averageDealSize)}</div>
          <div className="kpi-subtitle kpi-trend-up">+8.3% 前月比</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon red">
              <Calendar size={24} />
            </div>
            <span className="kpi-title">今週の予定</span>
          </div>
          <div className="kpi-value">18</div>
          <div className="kpi-subtitle">面談: 5件, 商談: 13件</div>
        </div>
      </div>

      {/* Charts Grid - 2x2 */}
      <div className="charts-container">
        <div className="chart-row">
          {/* 売上推移 */}
          <div className="chart-card chart-large">
            <h3>月別売上推移</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueChartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0078d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0078d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#605e5c" />
                <YAxis stroke="#605e5c" tickFormatter={formatCurrency} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
                <Area type="monotone" dataKey="売上" stroke="#0078d4" fillOpacity={1} fill="url(#colorRevenue)" />
                <Line type="monotone" dataKey="目標" stroke="#ca5010" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* 案件ステージ分布 */}
          <div className="chart-card">
            <h3>案件ステージ別分布</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={opportunityStageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {opportunityStageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-row">
          {/* 業種別売上 */}
          <div className="chart-card">
            <h3>業種別売上</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={industrySalesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#605e5c" tickFormatter={formatCurrency} />
                <YAxis dataKey="industry" type="category" stroke="#605e5c" width={80} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Bar dataKey="amount" fill="#107c10" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 活動実績推移 */}
          <div className="chart-card">
            <h3>活動実績推移（週次）</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={activityTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" stroke="#605e5c" />
                <YAxis stroke="#605e5c" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="面談" stroke="#0078d4" strokeWidth={2} />
                <Line type="monotone" dataKey="電話" stroke="#00bcf2" strokeWidth={2} />
                <Line type="monotone" dataKey="メール" stroke="#107c10" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Sections - 2 columns */}
      <div className="bottom-grid">
        {/* トップパフォーマー */}
        <div className="info-card">
          <h3>トップパフォーマー（顧客）</h3>
          <div className="top-accounts-list">
            {topAccounts.map((account, index) => (
              <div key={index} className="top-account-item" onClick={() => navigate('/accounts')}>
                <div className="top-account-rank">#{index + 1}</div>
                <div className="top-account-info">
                  <div className="top-account-name">{account.name}</div>
                  <div className="top-account-stats">
                    <span>{formatCurrency(account.revenue)}</span>
                    <span className="divider">•</span>
                    <span>{account.deals}件の契約</span>
                  </div>
                </div>
                <div className="top-account-trend">
                  {account.trend === 'up' ? (
                    <TrendingUp size={20} style={{ color: '#107c10' }} />
                  ) : (
                    <TrendingDown size={20} style={{ color: '#d13438' }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Communications */}
        <div className="info-card">
          <h3>最近のコミュニケーション履歴</h3>
          {recentCommunications.length > 0 ? (
            <ul className="recent-list">
              {recentCommunications.map(comm => (
                <li 
                  key={comm.id} 
                  className="recent-item"
                  onClick={() => navigate(`/accounts/${comm.accountId}`)}
                >
                  <div className="recent-item-header">
                    <div className="recent-item-title">
                      <FileText size={16} />
                      {comm.subject}
                    </div>
                    <div className="recent-item-date">
                      {formatDate(comm.createdOn)}
                    </div>
                  </div>
                  <div className="recent-item-account">
                    <Building2 size={14} />
                    {comm.accountName}
                  </div>
                  {comm.meetingSummary && (
                    <div className="recent-item-summary">
                      {comm.meetingSummary.substring(0, 80)}
                      {comm.meetingSummary.length > 80 ? '...' : ''}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <MessageSquare size={48} />
              </div>
              <p>コミュニケーション履歴がありません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
