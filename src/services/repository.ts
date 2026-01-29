import { Account, CommunicationHistory } from '../types';
import { mockAccounts, mockCommunicationHistory } from '../data/mockData';

// アカウント用のリポジトリ
class AccountRepository {
  private accounts: Account[] = [...mockAccounts];

  async getAll(): Promise<Account[]> {
    // 遅延をシミュレート
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...this.accounts];
  }

  async getById(id: string): Promise<Account | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.accounts.find(acc => acc.id === id) || null;
  }

  async create(data: Partial<Account>): Promise<Account> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const newAccount: Account = {
      id: `acc-${Date.now()}`,
      displayId: `ACC-${String(this.accounts.length + 1).padStart(3, '0')}`,
      name: data.name || '',
      accountNumber: data.accountNumber || '',
      email: data.email,
      phone: data.phone,
      website: data.website,
      revenue: data.revenue,
      numberOfEmployees: data.numberOfEmployees,
      industryCode: data.industryCode,
      description: data.description,
      address: data.address,
      createdOn: new Date().toISOString(),
      modifiedOn: new Date().toISOString(),
    };
    
    this.accounts.push(newAccount);
    return newAccount;
  }

  async update(id: string, data: Partial<Account>): Promise<Account | null> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const index = this.accounts.findIndex(acc => acc.id === id);
    if (index === -1) return null;
    
    this.accounts[index] = {
      ...this.accounts[index],
      ...data,
      modifiedOn: new Date().toISOString(),
    };
    
    return this.accounts[index];
  }

  async delete(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = this.accounts.findIndex(acc => acc.id === id);
    if (index === -1) return false;
    
    this.accounts.splice(index, 1);
    return true;
  }
}

// コミュニケーション履歴用のリポジトリ
class CommunicationHistoryRepository {
  private communications: CommunicationHistory[] = [...mockCommunicationHistory];

  async getAll(accountId?: string): Promise<CommunicationHistory[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (accountId) {
      return this.communications.filter(comm => comm.accountId === accountId);
    }
    return [...this.communications];
  }

  async getById(id: string): Promise<CommunicationHistory | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.communications.find(comm => comm.id === id) || null;
  }

  async create(data: Partial<CommunicationHistory>): Promise<CommunicationHistory> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newComm: CommunicationHistory = {
      id: `comm-${Date.now()}`,
      displayId: `COMM-${String(this.communications.length + 1).padStart(3, '0')}`,
      accountId: data.accountId || '',
      accountName: data.accountName || '',
      subject: data.subject || '',
      meetingSummary: data.meetingSummary,
      keyTopics: data.keyTopics,
      milestones: data.milestones,
      actionItems: data.actionItems,
      nextSteps: data.nextSteps,
      meetingDate: data.meetingDate,
      createdOn: new Date().toISOString(),
      modifiedOn: new Date().toISOString(),
    };
    
    this.communications.push(newComm);
    return newComm;
  }

  async update(id: string, data: Partial<CommunicationHistory>): Promise<CommunicationHistory | null> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = this.communications.findIndex(comm => comm.id === id);
    if (index === -1) return null;
    
    this.communications[index] = {
      ...this.communications[index],
      ...data,
      modifiedOn: new Date().toISOString(),
    };
    
    return this.communications[index];
  }

  async delete(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = this.communications.findIndex(comm => comm.id === id);
    if (index === -1) return false;
    
    this.communications.splice(index, 1);
    return true;
  }
}

// シングルトンインスタンス
export const accountRepository = new AccountRepository();
export const communicationHistoryRepository = new CommunicationHistoryRepository();
