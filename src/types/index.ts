// 顧客 (Account)
export interface Account {
  id: string;
  displayId: string;
  name: string;
  accountNumber: string;
  email?: string;
  phone?: string;
  website?: string;
  revenue?: number;
  numberOfEmployees?: number;
  industryCode?: string;
  description?: string;
  address?: string;
  createdOn: string;
  modifiedOn: string;
}

// コミュニケーション履歴 (Communication History as Activity)
export interface CommunicationHistory {
  id: string;
  displayId: string;
  accountId: string;
  accountName: string;
  subject: string;
  meetingSummary?: string;
  keyTopics?: string;
  milestones?: string;
  actionItems?: string;
  nextSteps?: string;
  meetingDate?: string;
  createdOn: string;
  modifiedOn: string;
}

// Meeting Insights (from Microsoft 365)
export interface MeetingInsight {
  id: string;
  subject: string;
  meetingDate: string;
  organizer: string;
  participants: string[];
  summary: string;
  keyTopics: string[];
  decisions: string[];
  actionItems: string[];
  nextSteps: string[];
}

// ユーザー
export interface User {
  id: string;
  displayName: string;
  email?: string;
}

// フォームデータ
export interface CommunicationHistoryFormData {
  accountId: string;
  subject: string;
  meetingSummary?: string;
  keyTopics?: string;
  milestones?: string;
  actionItems?: string;
  nextSteps?: string;
  meetingDate?: string;
}

// Dashboard KPI
export interface DashboardKPI {
  totalAccounts: number;
  totalCommunications: number;
  thisMonthCommunications: number;
  recentMeetings: number;
}

// Chart data
export interface ChartData {
  name: string;
  value: number;
}
