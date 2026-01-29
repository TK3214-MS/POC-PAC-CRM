import { useState } from 'react';
import { Briefcase, TrendingUp, Calendar } from 'lucide-react';
import '../pages/AccountList.css';

interface Opportunity {
  id: string;
  name: string;
  account: string;
  stage: string;
  amount: number;
  probability: number;
  closeDate: string;
  owner: string;
}

const mockOpportunities: Opportunity[] = [
  {
    id: '1',
    name: 'Azure移行プロジェクト',
    account: '株式会社コンテキスト',
    stage: '提案',
    amount: 15000000,
    probability: 60,
    closeDate: '2026-03-31',
    owner: '山田太郎',
  },
  {
    id: '2',
    name: 'Power Platform導入支援',
    account: '株式会社コンテキスト',
    stage: '商談中',
    amount: 8000000,
    probability: 75,
    closeDate: '2026-02-28',
    owner: '佐藤花子',
  },
  {
    id: '3',
    name: 'IoTセンサー導入プロジェクト',
    account: 'ファブリカム工業株式会社',
    stage: 'PoC実施中',
    amount: 25000000,
    probability: 80,
    closeDate: '2026-05-31',
    owner: '鈴木一郎',
  },
  {
    id: '4',
    name: 'ECサイトリニューアル',
    account: 'アドベンチャー商事',
    stage: '契約交渉',
    amount: 18000000,
    probability: 90,
    closeDate: '2026-02-15',
    owner: '田中美咲',
  },
  {
    id: '5',
    name: '在庫管理システム改善',
    account: 'ノースウィンド株式会社',
    stage: '要件定義',
    amount: 12000000,
    probability: 70,
    closeDate: '2026-04-30',
    owner: '高橋誠',
  },
];

export default function Opportunities() {
  const [opportunities] = useState<Opportunity[]>(mockOpportunities);

  const getStageColor = (stage: string) => {
    if (stage === '契約交渉') return 'active';
    if (stage === 'PoC実施中' || stage === '商談中') return 'pending';
    return '';
  };

  return (
    <div className="account-list">
      <div className="account-list-header">
        <h2>営業案件</h2>
        <button className="btn btn-primary">
          <Briefcase size={18} />
          案件を追加
        </button>
      </div>

      <table className="account-table">
        <thead>
          <tr>
            <th>案件名</th>
            <th>顧客</th>
            <th>ステージ</th>
            <th>金額</th>
            <th>確度</th>
            <th>完了予定日</th>
            <th>担当者</th>
          </tr>
        </thead>
        <tbody>
          {opportunities.map(opp => (
            <tr key={opp.id}>
              <td>
                <div className="account-name">
                  <Briefcase size={18} />
                  {opp.name}
                </div>
              </td>
              <td>{opp.account}</td>
              <td>
                <span className={`status-badge ${getStageColor(opp.stage)}`}>
                  {opp.stage}
                </span>
              </td>
              <td>¥{opp.amount.toLocaleString()}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <TrendingUp size={14} />
                  {opp.probability}%
                </div>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={14} />
                  {opp.closeDate}
                </div>
              </td>
              <td>{opp.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
