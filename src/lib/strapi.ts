import axios from 'axios';

// Strapi API 基礎設定
const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = import.meta.env.VITE_STRAPI_API_TOKEN;

// 建立 axios 實例
export const strapiApi = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    ...(API_TOKEN && { Authorization: `Bearer ${API_TOKEN}` }),
  },
});

// 通用介面定義
export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiEntity {
  id: number;
  attributes: Record<string, any>;
}

// Strapi 客戶端類別
class StrapiClient {
  // 取得單一項目
  async findOne<T>(
    contentType: string, 
    id: number, 
    params?: Record<string, any>
  ): Promise<StrapiEntity & { attributes: T }> {
    const response = await strapiApi.get(`/${contentType}/${id}`, { params });
    return response.data.data;
  }

  // 取得多個項目
  async find<T>(
    contentType: string, 
    params?: Record<string, any>
  ): Promise<StrapiResponse<(StrapiEntity & { attributes: T })[]>> {
    const response = await strapiApi.get(`/${contentType}`, { params });
    return response.data;
  }

  // 建立新項目
  async create<T>(
    contentType: string, 
    data: Partial<T>
  ): Promise<StrapiEntity & { attributes: T }> {
    const response = await strapiApi.post(`/${contentType}`, { data });
    return response.data.data;
  }

  // 更新項目
  async update<T>(
    contentType: string, 
    id: number, 
    data: Partial<T>
  ): Promise<StrapiEntity & { attributes: T }> {
    const response = await strapiApi.put(`/${contentType}/${id}`, { data });
    return response.data.data;
  }

  // 刪除項目
  async delete(contentType: string, id: number): Promise<void> {
    await strapiApi.delete(`/${contentType}/${id}`);
  }

  // 上傳檔案
  async upload(file: File): Promise<any> {
    const formData = new FormData();
    formData.append('files', file);
    
    const response = await strapiApi.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }
}

// 匯出單例實例
export const strapi = new StrapiClient();

// 常用的查詢參數建構器
export const queryBuilder = {
  populate: (fields: string | string[]) => ({
    populate: Array.isArray(fields) ? fields.join(',') : fields,
  }),
  
  filter: (filters: Record<string, any>) => ({
    filters,
  }),
  
  sort: (field: string, order: 'asc' | 'desc' = 'asc') => ({
    sort: `${field}:${order}`,
  }),
  
  pagination: (page: number, pageSize: number = 25) => ({
    pagination: {
      page,
      pageSize,
    },
  }),
  
  combine: (...params: Record<string, any>[]) => 
    params.reduce((acc, param) => ({ ...acc, ...param }), {}),
};

