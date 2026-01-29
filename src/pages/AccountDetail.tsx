import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Building2, 
  MessageSquare, 
  Plus,
  FileText
} from 'lucide-react';
import { accountRepository, communicationHistoryRepository } from '../services/repository';
import { Account, CommunicationHistory } from '../types';
import { format } from 'date-fns';
import CommunicationHistoryModal from '../components/CommunicationHistoryModal';
import './AccountDetail.css';

export default function AccountDetail() {
  const { id } = useParams<{ id: string }>();
  const [account, setAccount] = useState<Account | null>(null);
  const [communications, setCommunications] = useState<CommunicationHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingComm, setEditingComm] = useState<CommunicationHistory | undefined>();

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    if (!id) return;

    try {
      const [accountData, commsData] = await Promise.all([
        accountRepository.getById(id),
        communicationHistoryRepository.getAll(id),
      ]);

      setAccount(accountData);
      setCommunications(commsData);
    } catch (error) {
      console.error('Failed to load account data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCommunication = () => {
    setEditingComm(undefined);
    setIsModalOpen(true);
  };

  const handleEditCommunication = (comm: CommunicationHistory) => {
    setEditingComm(comm);
    setIsModalOpen(true);
  };

  const handleModalClose = async (refresh: boolean) => {
    setIsModalOpen(false);
    setEditingComm(undefined);
    
    if (refresh) {
      await loadData();
    }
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

  if (!account) {
    return <div className="error-state">顧客が見つかりません</div>;
  }

  return (
    <div className="account-detail">
      <Link to="/accounts" className="back-link">
        <ArrowLeft size={18} />
        顧客一覧に戻る
      </Link>

      <div className="account-header">
        <div className="account-header-top">
          <div className="account-title">
            <Building2 size={32} />
            <h1>{account.name}</h1>
          </div>
        </div>

        <div className="account-info-grid">
          <div className="account-info-item">
            <div className="account-info-label">顧客番号</div>
            <div className="account-info-value">{account.accountNumber}</div>
          </div>
          <div className="account-info-item">
            <div className="account-info-label">Email</div>
            <div className="account-info-value">{account.email || '-'}</div>
          </div>
          <div className="account-info-item">
            <div className="account-info-label">電話</div>
            <div className="account-info-value">{account.phone || '-'}</div>
          </div>
          <div className="account-info-item">
            <div className="account-info-label">Webサイト</div>
            <div className="account-info-value">{account.website || '-'}</div>
          </div>
          <div className="account-info-item">
            <div className="account-info-label">業界</div>
            <div className="account-info-value">{account.industryCode || '-'}</div>
          </div>
          <div className="account-info-item">
            <div className="account-info-label">住所</div>
            <div className="account-info-value">{account.address || '-'}</div>
          </div>
        </div>

        {account.description && (
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #edebe9' }}>
            <div className="account-info-label">説明</div>
            <div className="account-info-value" style={{ marginTop: '0.5rem' }}>
              {account.description}
            </div>
          </div>
        )}
      </div>

      <div className="section-card">
        <div className="section-header">
          <h2 className="section-title">
            <MessageSquare size={24} />
            コミュニケーション履歴
            <span style={{ 
              fontSize: '0.875rem', 
              fontWeight: 'normal', 
              color: '#605e5c' 
            }}>
              ({communications.length})
            </span>
          </h2>
          <button className="btn btn-primary" onClick={handleAddCommunication}>
            <Plus size={18} />
            追加
          </button>
        </div>

        {communications.length > 0 ? (
          <ul className="comm-list">
            {communications.map(comm => (
              <li 
                key={comm.id} 
                className="comm-item"
                onClick={() => handleEditCommunication(comm)}
              >
                <div className="comm-item-header">
                  <div className="comm-item-title">
                    <FileText size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
                    {comm.subject}
                  </div>
                  <div className="comm-item-date">
                    {formatDate(comm.createdOn)}
                  </div>
                </div>
                
                <div className="comm-item-content">
                  {comm.meetingSummary && (
                    <div className="comm-item-row">
                      <div className="comm-item-label">会議要約</div>
                      <div className="comm-item-text">{comm.meetingSummary}</div>
                    </div>
                  )}
                  
                  {comm.keyTopics && (
                    <div className="comm-item-row">
                      <div className="comm-item-label">キートピック</div>
                      <div className="comm-item-text">{comm.keyTopics}</div>
                    </div>
                  )}
                  
                  {comm.actionItems && (
                    <div className="comm-item-row">
                      <div className="comm-item-label">アクションアイテム</div>
                      <div className="comm-item-text">{comm.actionItems}</div>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <MessageSquare size={48} />
            </div>
            <p>コミュニケーション履歴がまだ登録されていません</p>
            <button className="btn btn-primary" onClick={handleAddCommunication}>
              <Plus size={18} />
              最初の履歴を追加
            </button>
          </div>
        )}
      </div>

      {isModalOpen && (
        <CommunicationHistoryModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          account={account}
          communication={editingComm}
        />
      )}
    </div>
  );
}
