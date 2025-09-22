// 環境變數設定
// 請在專案根目錄建立 .env.local 檔案並設定以下變數：
// VITE_STRAPI_URL=http://localhost:1337
// VITE_STRAPI_API_TOKEN=your_api_token_here

export const env = {
  STRAPI_URL: import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337',
  STRAPI_API_TOKEN: import.meta.env.VITE_STRAPI_API_TOKEN || '',
} as const;

