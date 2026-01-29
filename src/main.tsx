import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import { MsalProvider } from '@azure/msal-react';
import { PublicClientApplication } from '@azure/msal-browser';
import './index.css';
import App from './App';
import { PowerProvider } from './PowerProvider';
import { config, isDevelopment } from './config/environment';

// Copilot Studio 用の MSAL 設定（開発環境のみ）
// Power Apps 環境では Power Apps SDK の認証を使用するため不要
const msalConfig = {
  auth: {
    clientId: config.copilotStudio.entraClientId || 'your-client-id',
    authority: config.copilotStudio.entraAuthority || 'https://login.microsoftonline.com/common',
    redirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: 'localStorage' as const,
    storeAuthStateInCookie: false,
  },
};

const msalInstance = new PublicClientApplication(msalConfig);

// MSAL の初期化（開発環境のみ）
if (isDevelopment && config.copilotStudio.entraClientId) {
  await msalInstance.initialize();
}

function initApp() {
  const rootElement = document.getElementById('root');
  
  if (!rootElement) {
    const fallbackRoot = document.createElement('div');
    fallbackRoot.id = 'root';
    document.body.appendChild(fallbackRoot);
  }
  
  const finalRoot = document.getElementById('root');
  if (finalRoot) {
    const appContent = (
      <FluentProvider theme={webLightTheme}>
        <PowerProvider>
          <App />
        </PowerProvider>
      </FluentProvider>
    );

    createRoot(finalRoot).render(
      <StrictMode>
        {isDevelopment && config.copilotStudio.entraClientId ? (
          <MsalProvider instance={msalInstance}>
            {appContent}
          </MsalProvider>
        ) : (
          appContent
        )}
      </StrictMode>,
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
