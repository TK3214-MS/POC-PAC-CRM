import { MeetingInsight } from '../types';
import { mockMeetingInsights } from '../data/mockData';
import { config, useMockData } from '../config/environment';

/**
 * Microsoft 365 Meeting Insights サービス
 * 環境変数により MOCK データまたは実際の Microsoft Graph API を使用
 */
class MeetingInsightsService {
  /**
   * 直近の会議一覧を取得
   * @param daysBack 何日前までの会議を取得するか (環境設定からデフォルト値を取得)
   * @returns 会議一覧
   */
  async getRecentMeetings(daysBack: number = config.meetingInsights.daysBack): Promise<MeetingInsight[]> {
    if (useMockData) {
      console.log('📝 Using MOCK Meeting Insights data');
      return this.getMockMeetings(daysBack);
    }
    
    console.log('🌐 Fetching real Meeting Insights from Microsoft Graph API');
    return this.getRealMeetings(daysBack);
  }
  
  /**
   * MOCK データから会議一覧を取得
   */
  private async getMockMeetings(daysBack: number): Promise<MeetingInsight[]> {
    // ローディングをシミュレート
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysBack);
    
    return mockMeetingInsights
      .filter(meeting => new Date(meeting.meetingDate) >= cutoffDate)
      .sort((a, b) => new Date(b.meetingDate).getTime() - new Date(a.meetingDate).getTime());
  }
  
  /**
   * Microsoft Graph API から実際の会議一覧を取得
   * TODO: 実際の Graph API 実装
   */
  private async getRealMeetings(daysBack: number): Promise<MeetingInsight[]> {
    // TODO: Microsoft Graph API を使用した実装
    // const graphClient = this.getGraphClient();
    // const meetings = await graphClient
    //   .api('/me/onlineMeetings')
    //   .filter(`startDateTime ge ${cutoffDate.toISOString()}`)
    //   .get();
    
    console.warn('⚠️ Real Meeting Insights API not implemented yet, using MOCK data');
    return this.getMockMeetings(daysBack);
  }

  /**
   * 特定の会議の詳細を取得
   * @param meetingId 会議ID
   * @returns 会議の詳細情報
   */
  async getMeetingInsight(meetingId: string): Promise<MeetingInsight | null> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return mockMeetingInsights.find(meeting => meeting.id === meetingId) || null;
  }

  /**
   * 会議データをフォーム用にフォーマット
   * @param meeting 会議情報
   * @returns フォーム用のデータオブジェクト
   */
  formatMeetingForForm(meeting: MeetingInsight): {
    subject: string;
    meetingSummary: string;
    keyTopics: string;
    milestones: string;
    actionItems: string;
    nextSteps: string;
    meetingDate: string;
  } {
    return {
      subject: meeting.subject,
      meetingSummary: meeting.summary,
      keyTopics: meeting.keyTopics.join(', '),
      milestones: meeting.decisions.join('\n'),
      actionItems: meeting.actionItems.join('\n'),
      nextSteps: meeting.nextSteps.join('\n'),
      meetingDate: meeting.meetingDate,
    };
  }
}

export const meetingInsightsService = new MeetingInsightsService();
