import { useState } from 'react';
import { FileText, DollarSign, CheckCircle, Clock } from 'lucide-react';
import '../pages/AccountList.css';

interface Quote {
  id: string;
  quoteNumber: string;
  name: string;
  account: string;
  amount: number;
  status: string;
  validUntil: string;
  createdDate: string;
}

const mockQuotes: Quote[] = [
  {
    id: '1',
    quoteNumber: 'Q-2026-001',
    name: 'Azure移行プロジェクト 見積書',
    account: '株式会社コンテキスト',
    amount: 15000000,
    status: '承認済み',
    validUntil: '2026-02-28',
    createdDate: '2026-01-15',
  },
  {
    id: '2',
    quoteNumber: 'Q-2026-002',
    name: 'Power Platform導入支援 見積書',
    account: '株式会社コンテキスト',
    amount: 8000000,
    status: '提出済み',
    validUntil: '2026-02-15',
    createdDate: '2026-01-20',
  },
  {
    id: '3',
    quoteNumber: 'Q-2026-003',
    name: 'IoTセンサー導入 見積書',
    account: 'ファブリカム工業株式会社',
    amount: 25000000,
    status: '交渉中',
    validUntil: '2026-03-31',
    createdDate: '2026-01-18',
  },
  {
    id: '4',
    quoteNumber: 'Q-2026-004',
    name: 'ECサイトリニューアル 見積書',
    account: 'アドベンチャー商事',
    amount: 18000000,
    status: '契約済み',
    validUntil: '2026-02-28',
    createdDate: '2026-01-10',
  },
  {
    id: '5',
    quoteNumber: 'Q-2026-005',
    name: '在庫管理システム改善 見積書',
    account: 'ノースウィンド株式会社',
    amount: 12000000,
    status: 'ドラフト',
    validUntil: '2026-03-15',
    createdDate: '2026-01-25',
  },
];

export default function Quotes() {
  const [quotes] = useState<Quote[]>(mockQuotes);

  const getStatusColor = (status: string) => {
    if (status === '契約済み' || status === '承認済み') return 'active';
    if (status === '提出済み' || status === '交渉中') return 'pending';
    return '';
  };

  const getStatusIcon = (status: string) => {
    if (status === '契約済み' || status === '承認済み') return <CheckCircle size={14} />;
    if (status === '提出済み' || status === '交渉中') return <Clock size={14} />;
    return <FileText size={14} />;
  };

  return (
    <div className="account-list">
      <div className="account-list-header">
        <h2>見積・契約</h2>
        <button className="btn btn-primary">
          <FileText size={18} />
          見積書を作成
        </button>
      </div>

      <table className="account-table">
        <thead>
          <tr>
            <th>見積番号</th>
            <th>件名</th>
            <th>顧客</th>
            <th>金額</th>
            <th>ステータス</th>
            <th>有効期限</th>
            <th>作成日</th>
          </tr>
        </thead>
        <tbody>
          {quotes.map(quote => (
            <tr key={quote.id}>
              <td>
                <div className="account-name">
                  <FileText size={18} />
                  {quote.quoteNumber}
                </div>
              </td>
              <td>{quote.name}</td>
              <td>{quote.account}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <DollarSign size={14} />
                  ¥{quote.amount.toLocaleString()}
                </div>
              </td>
              <td>
                <span className={`status-badge ${getStatusColor(quote.status)}`}>
                  {getStatusIcon(quote.status)}
                  <span style={{ marginLeft: '0.25rem' }}>{quote.status}</span>
                </span>
              </td>
              <td>{quote.validUntil}</td>
              <td>{quote.createdDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
