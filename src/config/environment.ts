/**
 * 環境設定
 * .env ファイルから環境変数を読み込み、アプリケーション全体で使用する設定を提供
 */

export interface EnvironmentConfig {
  // Power Apps 環境設定
  powerApps: {
    environmentId: string;
    appId: string;
    envUrl: string;
    baseUrl: string;
  };
  
  // アプリケーション設定
  app: {
    name: string;
    version: string;
  };
  
  // 開発設定
  development: {
    useMockData: boolean;
  };
  
  // API 設定
  api: {
    baseUrl: string;
    timeout: number;
  };
  
  // Meeting Insights 設定
  meetingInsights: {
    enabled: boolean;
    daysBack: number;
  };
  
  // Azure AD / Entra ID 設定
  auth: {
    clientId: string;
    tenantId: string;
    redirectUri: string;
  };
  
  // フィーチャーフラグ
  features: {
    analytics: boolean;
    telemetry: boolean;
  };
  
  // Copilot Studio 設定 (Microsoft 365 Agents SDK)
  copilotStudio: {
    connectionString: string;
    entraClientId: string;
    entraAuthority: string;
  };
}

/**
 * 環境変数から設定を読み込む
 */
const getEnvironmentConfig = (): EnvironmentConfig => {
  return {
    powerApps: {
      environmentId: import.meta.env.VITE_ENVIRONMENT_ID || '',
      appId: import.meta.env.VITE_APP_ID || '',
      envUrl: import.meta.env.VITE_POWER_APPS_ENV_URL || '',
      baseUrl: import.meta.env.VITE_POWERAPPS_BASE_URL || '',
    },
    
    app: {
      name: import.meta.env.VITE_APP_NAME || 'POC PAC CRM',
      version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    },
    
    development: {
      useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true',
    },
    
    api: {
      baseUrl: import.meta.env.VITE_API_BASE_URL || '',
      timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),
    },
    
    meetingInsights: {
      enabled: import.meta.env.VITE_MEETING_INSIGHTS_ENABLED !== 'false',
      daysBack: parseInt(import.meta.env.VITE_MEETING_INSIGHTS_DAYS_BACK || '30', 10),
    },
    
    auth: {
      clientId: import.meta.env.VITE_ENTRA_CLIENT_ID || '',
      tenantId: import.meta.env.VITE_ENTRA_TENANT_ID || '',
      redirectUri: import.meta.env.VITE_ENTRA_REDIRECT_URI || window.location.origin,
    },
    
    features: {
      analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
      telemetry: import.meta.env.VITE_ENABLE_TELEMETRY === 'true',
    },
    
    copilotStudio: {
      connectionString: import.meta.env.VITE_COPILOT_CONNECTION_STRING || '',
      entraClientId: import.meta.env.VITE_COPILOT_ENTRA_CLIENT_ID || '',
      entraAuthority: import.meta.env.VITE_COPILOT_ENTRA_AUTHORITY || '',
    },
  };
};

/**
 * アプリケーション設定（シングルトン）
 */
export const config = getEnvironmentConfig();

/**
 * 開発環境かどうかを判定
 */
export const isDevelopment = import.meta.env.DEV;

/**
 * 本番環境かどうかを判定
 */
export const isProduction = import.meta.env.PROD;

/**
 * MOCK データを使用するかどうかを判定
 */
export const useMockData = config.development.useMockData || isDevelopment;

/**
 * 設定情報をコンソールに出力（開発環境のみ）
 */
if (isDevelopment) {
  console.log('🔧 Environment Configuration:', {
    mode: import.meta.env.MODE,
    isDevelopment,
    isProduction,
    useMockData,
    config: {
      ...config,
      // センシティブ情報はマスク
      auth: {
        ...config.auth,
        clientId: config.auth.clientId ? '***' : '',
        tenantId: config.auth.tenantId ? '***' : '',
      },
    },
  });
}
