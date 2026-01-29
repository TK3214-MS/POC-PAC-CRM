import { TrendingUp, DollarSign, Target, Award } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import '../pages/Dashboard.css';

const monthlyForecast = [
  { month: '1月', 予測: 45000000, 実績: 42000000 },
  { month: '2月', 予測: 52000000, 実績: 48000000 },
  { month: '3月', 予測: 58000000, 実績: 55000000 },
  { month: '4月', 予測: 61000000, 実績: 0 },
  { month: '5月', 予測: 65000000, 実績: 0 },
  { month: '6月', 予測: 70000000, 実績: 0 },
];

const opportunityByStage = [
  { name: 'リード', value: 15000000, count: 8 },
  { name: '提案', value: 35000000, count: 5 },
  { name: '商談中', value: 48000000, count: 7 },
  { name: 'PoC実施中', value: 62000000, count: 4 },
  { name: '契約交渉', value: 78000000, count: 3 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE'];

export default function Forecast() {
  const totalPipeline = opportunityByStage.reduce((sum, item) => sum + item.value, 0);
  const weightedValue = opportunityByStage.reduce((sum, item, index) => {
    const probability = [20, 40, 60, 80, 90][index];
    return sum + (item.value * probability / 100);
  }, 0);

  return (
    <div className="dashboard">
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>売上予測</h2>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon blue">
              <DollarSign size={24} />
            </div>
            <span className="kpi-title">総パイプライン</span>
          </div>
          <div className="kpi-value">¥{(totalPipeline / 100000000).toFixed(1)}億</div>
          <div className="kpi-subtitle">全案件合計</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon green">
              <TrendingUp size={24} />
            </div>
            <span className="kpi-title">加重売上予測</span>
          </div>
          <div className="kpi-value">¥{(weightedValue / 100000000).toFixed(1)}億</div>
          <div className="kpi-subtitle">確度加味後</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon orange">
              <Target size={24} />
            </div>
            <span className="kpi-title">今四半期目標</span>
          </div>
          <div className="kpi-value">¥1.5億</div>
          <div className="kpi-subtitle">達成率: 103%</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon purple">
              <Award size={24} />
            </div>
            <span className="kpi-title">成約率</span>
          </div>
          <div className="kpi-value">68%</div>
          <div className="kpi-subtitle">過去3ヶ月平均</div>
        </div>
      </div>

      {/* Charts */}
      <div className="chart-grid">
        <div className="chart-card">
          <h3>月次売上予測 vs 実績</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyForecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `¥${Number(value).toLocaleString()}`} />
              <Legend />
              <Line type="monotone" dataKey="予測" stroke="#0078d4" strokeWidth={2} />
              <Line type="monotone" dataKey="実績" stroke="#107c10" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>ステージ別案件金額</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={opportunityByStage}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ¥${(value / 10000000).toFixed(0)}M`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {opportunityByStage.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `¥${Number(value).toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-card" style={{ marginTop: '1.5rem' }}>
        <h3>ステージ別案件数と金額</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={opportunityByStage}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `¥${Number(value).toLocaleString()}`} />
            <Legend />
            <Bar dataKey="value" fill="#0078d4" name="金額" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
