import { useState } from 'react';
import { Calendar, Phone, Mail, Video, MessageSquare } from 'lucide-react';
import '../pages/AccountList.css';

interface Activity {
  id: string;
  type: string;
  subject: string;
  account: string;
  contact: string;
  date: string;
  duration: string;
  status: string;
}

const mockActivities: Activity[] = [
  {
    id: '1',
    type: '会議',
    subject: 'DXロードマップ策定会議',
    account: '株式会社コンテキスト',
    contact: '山田太郎',
    date: '2026-01-27 10:00',
    duration: '120分',
    status: '完了',
  },
  {
    id: '2',
    type: '電話',
    subject: 'IoTプロジェクトフォローアップ',
    account: 'ファブリカム工業株式会社',
    contact: '高橋誠',
    date: '2026-01-26 14:00',
    duration: '30分',
    status: '完了',
  },
  {
    id: '3',
    type: 'メール',
    subject: '見積書送付',
    account: 'アドベンチャー商事',
    contact: '中村誠',
    date: '2026-01-25 09:00',
    duration: '-',
    status: '送信済み',
  },
  {
    id: '4',
    type: 'オンライン会議',
    subject: 'Power Platform デモ',
    account: '株式会社コンテキスト',
    contact: '佐藤花子',
    date: '2026-01-29 15:00',
    duration: '60分',
    status: '予定',
  },
  {
    id: '5',
    type: '訪問',
    subject: '要件ヒアリング',
    account: 'ノースウィンド株式会社',
    contact: '吉田健',
    date: '2026-01-30 13:00',
    duration: '90分',
    status: '予定',
  },
  {
    id: '6',
    type: 'タスク',
    subject: '提案書作成',
    account: 'ファブリカム工業株式会社',
    contact: '高橋誠',
    date: '2026-02-01',
    duration: '-',
    status: '進行中',
  },
];

export default function Activities() {
  const [activities] = useState<Activity[]>(mockActivities);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case '会議':
      case '訪問':
        return <Calendar size={16} />;
      case '電話':
        return <Phone size={16} />;
      case 'メール':
        return <Mail size={16} />;
      case 'オンライン会議':
        return <Video size={16} />;
      default:
        return <MessageSquare size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    if (status === '完了' || status === '送信済み') return 'active';
    if (status === '予定') return 'pending';
    return '';
  };

  return (
    <div className="account-list">
      <div className="account-list-header">
        <h2>活動</h2>
        <button className="btn btn-primary">
          <Calendar size={18} />
          活動を追加
        </button>
      </div>

      <table className="account-table">
        <thead>
          <tr>
            <th>種類</th>
            <th>件名</th>
            <th>顧客</th>
            <th>担当者</th>
            <th>日時</th>
            <th>所要時間</th>
            <th>ステータス</th>
          </tr>
        </thead>
        <tbody>
          {activities.map(activity => (
            <tr key={activity.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {getTypeIcon(activity.type)}
                  {activity.type}
                </div>
              </td>
              <td>
                <div className="account-name">
                  {activity.subject}
                </div>
              </td>
              <td>{activity.account}</td>
              <td>{activity.contact}</td>
              <td>{activity.date}</td>
              <td>{activity.duration}</td>
              <td>
                <span className={`status-badge ${getStatusColor(activity.status)}`}>
                  {activity.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
