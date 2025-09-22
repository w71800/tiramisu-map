import { useState, useEffect } from 'react';
import { strapi, StrapiResponse, StrapiEntity } from '@/lib/strapi';

export interface UseStrapiOptions {
  contentType: string;
  params?: Record<string, any>;
  enabled?: boolean;
}

export interface UseStrapiReturn<T> {
  data: (StrapiEntity & { attributes: T })[] | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

// 用於取得多個項目的 Hook
export function useStrapi<T = any>({
  contentType,
  params,
  enabled = true,
}: UseStrapiOptions): UseStrapiReturn<T> {
  const [data, setData] = useState<(StrapiEntity & { attributes: T })[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!enabled) return;
    
    setLoading(true);
    setError(null);

    try {
      const response: StrapiResponse<(StrapiEntity & { attributes: T })[]> = 
        await strapi.find(contentType, params);
      setData(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '發生未知錯誤';
      setError(errorMessage);
      console.error(`取得 ${contentType} 資料時發生錯誤:`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [contentType, JSON.stringify(params), enabled]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}

// 用於取得單一項目的 Hook
export function useStrapiOne<T = any>(
  contentType: string,
  id: number | null,
  params?: Record<string, any>
) {
  const [data, setData] = useState<(StrapiEntity & { attributes: T }) | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);

    try {
      const response = await strapi.findOne<T>(contentType, id, params);
      setData(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '發生未知錯誤';
      setError(errorMessage);
      console.error(`取得 ${contentType}/${id} 資料時發生錯誤:`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [contentType, id, JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}

// 用於建立/更新/刪除的 Hook
export function useStrapiMutation<T = any>(contentType: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (data: Partial<T>) => {
    setLoading(true);
    setError(null);

    try {
      const response = await strapi.create<T>(contentType, data);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '建立資料時發生錯誤';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: number, data: Partial<T>) => {
    setLoading(true);
    setError(null);

    try {
      const response = await strapi.update<T>(contentType, id, data);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '更新資料時發生錯誤';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      await strapi.delete(contentType, id);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '刪除資料時發生錯誤';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    create,
    update,
    remove,
    loading,
    error,
  };
}

