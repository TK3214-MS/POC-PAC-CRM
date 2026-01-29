/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENVIRONMENT_ID: string;
  readonly VITE_APP_ID: string;
  readonly VITE_POWERAPPS_BASE_URL: string;
  readonly VITE_USE_MOCK_DATA: string;
  readonly VITE_ENTRA_CLIENT_ID: string;
  readonly VITE_ENTRA_TENANT_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
