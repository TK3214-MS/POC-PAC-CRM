import { initialize, getContext } from '@microsoft/power-apps/app';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface User {
  id: string;
  displayName: string;
  emailAddress?: string;
  email?: string;
}

interface PowerContextType {
  isInitialized: boolean;
  isPowerApps: boolean;
  currentUser: User | null;
  user: User | null;
  webAPI: any | null;
}

const PowerContext = createContext<PowerContextType>({
  isInitialized: false,
  isPowerApps: false,
  currentUser: null,
  user: null,
  webAPI: null,
});

export const usePowerApps = () => useContext(PowerContext);
export const usePowerContext = () => useContext(PowerContext);

interface PowerProviderProps {
  children: ReactNode;
}

export const PowerProvider = ({ children }: PowerProviderProps) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isPowerApps, setIsPowerApps] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [webAPI, setWebAPI] = useState<any | null>(null);

  useEffect(() => {
    const initApp = async () => {
      try {
        console.log('🚀 Starting Power Platform SDK initialization...');
        
        await initialize();
        console.log('✅ Power Platform SDK initialize() completed');
        
        // getContext() にタイムアウトを設定（2秒）
        const contextPromise = getContext();
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('getContext timeout')), 2000)
        );
        
        const context = await Promise.race([contextPromise, timeoutPromise]) as any;
        console.log('📋 Context acquired:', context);
        console.log('🔍 Context keys:', Object.keys(context));
        console.log('🔍 Context.webAPI exists?', 'webAPI' in context);
        
        setIsPowerApps(true);
        
        // WebAPI の取得を試みる（複数の方法）
        let webAPIInstance = null;
        
        // 方法1: context.webAPI
        if (context.webAPI) {
          webAPIInstance = context.webAPI;
          console.log('✅ WebAPI available from context.webAPI');
        }
        // 方法2: グローバル import
        else {
          try {
            const powerAppsModule = await import('@microsoft/power-apps/app');
            console.log('🔍 Power Apps module keys:', Object.keys(powerAppsModule));
            if (powerAppsModule.webAPI) {
              webAPIInstance = powerAppsModule.webAPI;
              console.log('✅ WebAPI available from module.webAPI');
            } else {
              console.warn('⚠️ WebAPI not found in Power Apps module');
            }
          } catch (err) {
            console.error('❌ Failed to import Power Apps module:', err);
          }
        }
        
        if (webAPIInstance) {
          setWebAPI(webAPIInstance);
          console.log('✅ WebAPI set successfully, type:', typeof webAPIInstance);
          console.log('🔍 WebAPI methods:', Object.keys(webAPIInstance));
        } else {
          console.warn('⚠️ WebAPI not available - will attempt mock authentication');
        }
        
        if (context.user && context.user.objectId) {
          const user = {
            id: context.user.objectId,
            displayName: context.user.fullName || 'Power Apps User',
            emailAddress: context.user.userPrincipalName,
            email: context.user.userPrincipalName,
          };
          setCurrentUser(user);
          
          console.log('✅ Power Apps initialized with user:', user);
        } else {
          const fallbackUser = {
            id: context.page?.appId || 'powerapp-user',
            displayName: 'Power Apps User',
            emailAddress: undefined,
            email: undefined,
          };
          setCurrentUser(fallbackUser);
          console.warn('⚠️ User context not available, using fallback:', fallbackUser);
        }
      } catch (error) {
        console.error('❌ Failed to initialize Power Platform SDK:', error);
        console.log('⬇️ Falling back to local development mode');
        
        setIsPowerApps(false);
        const mockUser = { 
          id: 'dev-user-001', 
          displayName: '山田 太郎',
          emailAddress: 'yamada.taro@contoso.com',
          email: 'yamada.taro@contoso.com'
        };
        setCurrentUser(mockUser);
        console.log('✅ Using MOCK user:', mockUser);
      } finally {
        console.log('🏁 Setting isInitialized to true');
        setIsInitialized(true);
        console.log('🏁 isInitialized set complete');
      }
    };

    initApp();
  }, []);

  return (
    <PowerContext.Provider value={{ 
      isInitialized, 
      isPowerApps, 
      currentUser,
      user: currentUser,
      webAPI
    }}>
      {children}
    </PowerContext.Provider>
  );
};
