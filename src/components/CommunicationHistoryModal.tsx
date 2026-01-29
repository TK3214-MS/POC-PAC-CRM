import { useState, useEffect } from 'react';
import { X, MessageSquare } from 'lucide-react';
import { Account, CommunicationHistory } from '../types';
import { communicationHistoryRepository } from '../services/repository';
import MeetingInsightsPanel from './MeetingInsightsPanel';
import copilotImage from '../assets/Copilot.jpeg';
import './CommunicationHistoryModal.css';

interface CommunicationHistoryModalProps {
  isOpen: boolean;
  onClose: (refresh: boolean) => void;
  account: Account;
  communication?: CommunicationHistory;
}

export default function CommunicationHistoryModal({
  isOpen,
  onClose,
  account,
  communication,
}: CommunicationHistoryModalProps) {
  const [formData, setFormData] = useState({
    subject: '',
    meetingSummary: '',
    keyTopics: '',
    milestones: '',
    actionItems: '',
    nextSteps: '',
    meetingDate: '',
  });
  const [showMeetingInsights, setShowMeetingInsights] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (communication) {
      setFormData({
        subject: communication.subject,
        meetingSummary: communication.meetingSummary || '',
        keyTopics: communication.keyTopics || '',
        milestones: communication.milestones || '',
        actionItems: communication.actionItems || '',
        nextSteps: communication.nextSteps || '',
        meetingDate: communication.meetingDate || '',
      });
    } else {
      setFormData({
        subject: '',
        meetingSummary: '',
        keyTopics: '',
        milestones: '',
        actionItems: '',
        nextSteps: '',
        meetingDate: '',
      });
    }
  }, [communication]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // エラーをクリア
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.subject.trim()) {
      newErrors.subject = '件名は必須です';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    setIsSaving(true);
    try {
      if (communication) {
        // 更新
        await communicationHistoryRepository.update(communication.id, {
          ...formData,
          accountId: account.id,
          accountName: account.name,
        });
      } else {
        // 新規作成
        await communicationHistoryRepository.create({
          ...formData,
          accountId: account.id,
          accountName: account.name,
        });
      }

      // 保存成功
      onClose(true);
    } catch (error) {
      console.error('Failed to save communication history:', error);
      alert('保存に失敗しました');
    } finally {
      setIsSaving(false);
    }
  };

  const handleApplyMeetingInsight = (insightData: typeof formData) => {
    setFormData(insightData);
    setShowMeetingInsights(false);
  };

  const handleCopilotClick = () => {
    setShowMeetingInsights(!showMeetingInsights);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => onClose(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {isSaving && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <div className="loading-text">保存しています...</div>
          </div>
        )}

        <div className="modal-header">
          <h2>
            <MessageSquare size={24} />
            {communication ? 'コミュニケーション履歴を編集' : 'コミュニケーション履歴を追加'}
          </h2>
          <div className="modal-header-actions">
            <button
              type="button"
              className="modal-copilot-button"
              onClick={handleCopilotClick}
              title="Meeting Insightsから自動入力"
            >
              <img src={copilotImage} alt="Copilot" className="modal-copilot-icon" />
            </button>
            <button className="modal-close" onClick={() => onClose(false)}>
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {showMeetingInsights && (
            <MeetingInsightsPanel onApplyInsight={handleApplyMeetingInsight} />
          )}

          <div className="form-field">
            <label className="required">顧客</label>
            <input type="text" value={account.name} disabled />
          </div>

          <div className="form-field">
            <label className="required">件名</label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="例: DXロードマップ策定会議"
            />
            {errors.subject && <div className="error-message">{errors.subject}</div>}
          </div>

          <div className="form-field">
            <label>会議日時</label>
            <input
              type="datetime-local"
              value={formData.meetingDate}
              onChange={(e) => handleChange('meetingDate', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label>会議の要約</label>
            <textarea
              value={formData.meetingSummary}
              onChange={(e) => handleChange('meetingSummary', e.target.value)}
              placeholder="会議の全体的な内容を要約してください"
              rows={3}
            />
          </div>

          <div className="form-field">
            <label>キートピック</label>
            <textarea
              value={formData.keyTopics}
              onChange={(e) => handleChange('keyTopics', e.target.value)}
              placeholder="議論された主要なトピックをカンマ区切りで入力"
              rows={2}
            />
          </div>

          <div className="form-field">
            <label>決定事項・マイルストーン</label>
            <textarea
              value={formData.milestones}
              onChange={(e) => handleChange('milestones', e.target.value)}
              placeholder="会議で決定された事項や重要なマイルストーンを入力"
              rows={3}
            />
          </div>

          <div className="form-field">
            <label>アクションアイテム</label>
            <textarea
              value={formData.actionItems}
              onChange={(e) => handleChange('actionItems', e.target.value)}
              placeholder="実施すべきアクションアイテムを入力"
              rows={3}
            />
          </div>

          <div className="form-field">
            <label>次のステップ</label>
            <textarea
              value={formData.nextSteps}
              onChange={(e) => handleChange('nextSteps', e.target.value)}
              placeholder="次に取るべきステップを入力"
              rows={2}
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => onClose(false)}>
            キャンセル
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? '保存中...' : '保存'}
          </button>
        </div>
      </div>
    </div>
  );
}
