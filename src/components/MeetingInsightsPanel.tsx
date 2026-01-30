import { useState, useEffect } from 'react';
import { Calendar, User, CheckCircle } from 'lucide-react';
import { MeetingInsight } from '../types';
import { meetingInsightsService } from '../services/meetingInsightsService';
import { format } from 'date-fns';
import copilotImage from '../assets/Copilot.jpeg';
import './MeetingInsightsPanel.css';

interface MeetingInsightsPanelProps {
  onApplyInsight: (data: {
    subject: string;
    meetingSummary: string;
    keyTopics: string;
    milestones: string;
    actionItems: string;
    nextSteps: string;
    meetingDate: string;
  }) => void;
}

export default function MeetingInsightsPanel({ onApplyInsight }: MeetingInsightsPanelProps) {
  const [meetings, setMeetings] = useState<MeetingInsight[]>([]);
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingInsight | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    setLoading(true);
    try {
      // MOCKサービスから会議一覧を取得（ローディングアニメーション付き）
      const data = await meetingInsightsService.getRecentMeetings(30);
      setMeetings(data);
    } catch (error) {
      console.error('Failed to load meetings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMeetingClick = (meeting: MeetingInsight) => {
    setSelectedMeeting(meeting);
  };

  const handleApply = () => {
    if (selectedMeeting) {
      const formData = meetingInsightsService.formatMeetingForForm(selectedMeeting);
      onApplyInsight(formData);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'yyyy/MM/dd HH:mm');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="meeting-insights-panel">
      <div className="meeting-insights-header">
        <img src={copilotImage} alt="Copilot" className="copilot-icon-img" />
        <span>Meeting Insights - 会議から自動入力</span>
      </div>
      
      <div className="meeting-insights-description">
        直近30日間のMicrosoft Teams会議から、コミュニケーション履歴に自動入力できます。
        会議を選択して、内容を確認後に適用してください。
      </div>

      {loading ? (
        <div className="loading-meetings">
          <div className="spinner"></div>
          <div className="loading-text">会議を読み込んでいます...</div>
        </div>
      ) : meetings.length > 0 ? (
        <>
          <div className="meeting-list">
            {meetings.map(meeting => (
              <div
                key={meeting.id}
                className={`meeting-item ${selectedMeeting?.id === meeting.id ? 'selected' : ''}`}
                onClick={() => handleMeetingClick(meeting)}
              >
                <div className="meeting-item-subject">
                  {selectedMeeting?.id === meeting.id && (
                    <CheckCircle size={18} style={{ color: '#107c10' }} />
                  )}
                  {meeting.subject}
                </div>
                <div className="meeting-item-meta">
                  <div className="meeting-item-meta-item">
                    <Calendar size={14} />
                    <span>{formatDate(meeting.meetingDate)}</span>
                  </div>
                  <div className="meeting-item-meta-item">
                    <User size={14} />
                    <span>{meeting.organizer}</span>
                  </div>
                  <div className="meeting-item-meta-item">
                    <span>{meeting.participants.length}名参加</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedMeeting && (
            <>
              <div className="meeting-preview">
                <div className="meeting-preview-title">プレビュー</div>
                
                <div className="preview-section">
                  <div className="preview-section-title">会議要約</div>
                  <div className="preview-section-content">{selectedMeeting.summary}</div>
                </div>

                <div className="preview-section">
                  <div className="preview-section-title">キートピック</div>
                  <ul className="preview-section-list">
                    {selectedMeeting.keyTopics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="preview-section">
                  <div className="preview-section-title">決定事項・マイルストーン</div>
                  <ul className="preview-section-list">
                    {selectedMeeting.decisions.map((decision, index) => (
                      <li key={index}>{decision}</li>
                    ))}
                  </ul>
                </div>

                <div className="preview-section">
                  <div className="preview-section-title">アクションアイテム</div>
                  <ul className="preview-section-list">
                    {selectedMeeting.actionItems.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="preview-section">
                  <div className="preview-section-title">次のステップ</div>
                  <ul className="preview-section-list">
                    {selectedMeeting.nextSteps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button className="apply-button" onClick={handleApply}>
                <img src={copilotImage} alt="Copilot" className="copilot-icon-img-small" />
                <span>この会議の内容をフォームに反映</span>
              </button>
            </>
          )}
        </>
      ) : (
        <div className="empty-meeting-state">
          <div className="empty-meeting-state-icon">
            <Calendar size={48} />
          </div>
          <p>過去30日間に会議が見つかりませんでした</p>
        </div>
      )}
    </div>
  );
}
