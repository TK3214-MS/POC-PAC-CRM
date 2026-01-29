import { useState } from 'react';
import { User, Mail, Phone, Building2, Briefcase } from 'lucide-react';
import '../pages/AccountList.css';

interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  department: string;
}

const mockContacts: Contact[] = [
  {
    id: '1',
    name: '山田 太郎',
    title: 'CTO',
    company: '株式会社コンテキスト',
    email: 'yamada@contoso.com',
    phone: '03-1234-5678',
    department: 'IT部門',
  },
  {
    id: '2',
    name: '佐藤 花子',
    title: 'デジタル戦略部長',
    company: '株式会社コンテキスト',
    email: 'sato@contoso.com',
    phone: '03-1234-5679',
    department: '経営企画',
  },
  {
    id: '3',
    name: '高橋 誠',
    title: '製造部門マネージャー',
    company: 'ファブリカム工業株式会社',
    email: 'takahashi@fabrikam.co.jp',
    phone: '06-9876-5432',
    department: '製造部',
  },
  {
    id: '4',
    name: '田中 美咲',
    title: 'IT推進室長',
    company: '株式会社コンテキスト',
    email: 'tanaka@contoso.com',
    phone: '03-1234-5680',
    department: 'IT推進室',
  },
  {
    id: '5',
    name: '中村 誠',
    title: 'EC事業部長',
    company: 'アドベンチャー商事',
    email: 'nakamura@adventure-works.jp',
    phone: '052-3456-7890',
    department: 'EC事業部',
  },
  {
    id: '6',
    name: '吉田 健',
    title: '物流部門責任者',
    company: 'ノースウィンド株式会社',
    email: 'yoshida@northwind.co.jp',
    phone: '092-7654-3210',
    department: '物流部',
  },
];

export default function Contacts() {
  const [contacts] = useState<Contact[]>(mockContacts);

  return (
    <div className="account-list">
      <div className="account-list-header">
        <h2>取引先担当者</h2>
        <button className="btn btn-primary">
          <User size={18} />
          担当者を追加
        </button>
      </div>

      <table className="account-table">
        <thead>
          <tr>
            <th>氏名</th>
            <th>役職</th>
            <th>会社</th>
            <th>部署</th>
            <th>Email</th>
            <th>電話</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(contact => (
            <tr key={contact.id}>
              <td>
                <div className="account-name">
                  <User size={18} />
                  {contact.name}
                </div>
              </td>
              <td>{contact.title}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Building2 size={14} />
                  {contact.company}
                </div>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Briefcase size={14} />
                  {contact.department}
                </div>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={14} />
                  {contact.email}
                </div>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={14} />
                  {contact.phone}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
