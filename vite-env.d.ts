interface ImportMetaEnv {
  readonly VITE_BASE_URL: string;
  readonly VITE_WS_SERVER_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
