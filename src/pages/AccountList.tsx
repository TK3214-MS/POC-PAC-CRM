import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { accountRepository } from '../services/repository';
import { Account } from '../types';
import './AccountList.css';

export default function AccountList() {
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      const data = await accountRepository.getAll();
      setAccounts(data);
    } catch (error) {
      console.error('Failed to load accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRowClick = (accountId: string) => {
    navigate(`/accounts/${accountId}`);
  };

  if (loading) {
    return <div className="loading">読み込み中...</div>;
  }

  return (
    <div className="account-list">
      <div className="account-list-header">
        <h2>顧客一覧</h2>
      </div>

      {accounts.length > 0 ? (
        <table className="account-table">
          <thead>
            <tr>
              <th>顧客名</th>
              <th>顧客番号</th>
              <th>Email</th>
              <th>電話</th>
              <th>業界</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map(account => (
              <tr key={account.id} onClick={() => handleRowClick(account.id)}>
                <td>
                  <div className="account-name">
                    <Building2 size={18} />
                    {account.name}
                  </div>
                </td>
                <td>{account.accountNumber}</td>
                <td>{account.email || '-'}</td>
                <td>{account.phone || '-'}</td>
                <td>{account.industryCode || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Building2 size={64} />
          </div>
          <p>顧客がまだ登録されていません</p>
        </div>
      )}
    </div>
  );
}
