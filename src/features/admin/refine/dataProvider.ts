import {
  DataProvider,
  BaseRecord,
  GetListParams,
  GetListResponse,
  GetOneParams,
  GetOneResponse,
  CreateParams,
  CreateResponse,
  UpdateParams,
  UpdateResponse,
  DeleteOneParams,
  DeleteOneResponse,
  CustomParams,
  CustomResponse,
  HttpError,
} from '@refinedev/core';

const API_BASE_URL = '/api/admin';

async function handleResponse<T = any>(res: Response): Promise<T> {
  let json: any = {};
  try {
    json = await res.json();
  } catch {
    json = {};
  }

  if (!res.ok) {
    const error: HttpError = {
      message: json?.error || res.statusText || 'An error occurred during request',
      statusCode: res.status,
    };
    throw error;
  }

  return json;
}

export const dataProvider: DataProvider = {
  getApiUrl: () => API_BASE_URL,

  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
    pagination,
    sorters,
    filters,
    meta,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    const params = new URLSearchParams();

    // 1. Pagination
    if (pagination) {
      const current = pagination.currentPage ?? (pagination as any).current ?? 1;
      const pageSize = pagination.pageSize ?? 25;
      const start = (current - 1) * pageSize;
      const end = start + pageSize;

      params.append('_start', start.toString());
      params.append('_end', end.toString());
      params.append('page', current.toString());
      params.append('limit', pageSize.toString());
    }

    // 2. Sorters
    if (sorters && sorters.length > 0) {
      params.append('_sort', sorters[0].field);
      params.append('_order', sorters[0].order);
    }

    // 3. Filters
    if (filters && filters.length > 0) {
      for (const filter of filters) {
        if ('field' in filter && filter.value !== undefined && filter.value !== null) {
          if (filter.field === 'q' || filter.field === 'search') {
            params.append('q', String(filter.value));
          } else {
            params.append(filter.field, String(filter.value));
          }
        }
      }
    }

    // 4. Meta query params
    if (meta?.query) {
      for (const [key, val] of Object.entries(meta.query)) {
        if (val !== undefined && val !== null) {
          params.append(key, String(val));
        }
      }
    }

    const queryString = params.toString();
    const url = `${API_BASE_URL}/${resource}${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(meta?.headers || {}),
      },
    });

    const json = await handleResponse(res);
    const totalCountHeader = res.headers.get('x-total-count');
    const total =
      json.total !== undefined
        ? Number(json.total)
        : totalCountHeader
        ? parseInt(totalCountHeader, 10)
        : Array.isArray(json.data)
        ? json.data.length
        : 0;

    return {
      data: (json.data || []) as TData[],
      total,
    };
  },

  getOne: async <TData extends BaseRecord = BaseRecord>({
    resource,
    id,
    meta,
  }: GetOneParams): Promise<GetOneResponse<TData>> => {
    const url = `${API_BASE_URL}/${resource}/${id}`;

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(meta?.headers || {}),
      },
    });

    const json = await handleResponse(res);
    return {
      data: (json.data || json) as TData,
    };
  },

  create: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    variables,
    meta,
  }: CreateParams<TVariables>): Promise<CreateResponse<TData>> => {
    const url = `${API_BASE_URL}/${resource}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(meta?.headers || {}),
      },
      body: JSON.stringify(variables),
    });

    const json = await handleResponse(res);
    return {
      data: (json.data || json) as TData,
    };
  },

  update: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    id,
    variables,
    meta,
  }: UpdateParams<TVariables>): Promise<UpdateResponse<TData>> => {
    const url = `${API_BASE_URL}/${resource}/${id}`;

    const res = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(meta?.headers || {}),
      },
      body: JSON.stringify(variables),
    });

    const json = await handleResponse(res);
    return {
      data: (json.data || json) as TData,
    };
  },

  deleteOne: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    id,
    meta,
  }: DeleteOneParams<TVariables>): Promise<DeleteOneResponse<TData>> => {
    const url = `${API_BASE_URL}/${resource}/${id}`;

    const res = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(meta?.headers || {}),
      },
    });

    const json = await handleResponse(res);
    return {
      data: (json.data || { id }) as TData,
    };
  },

  getMany: async <TData extends BaseRecord = BaseRecord>({
    resource,
    ids,
    meta,
  }: {
    resource: string;
    ids: (string | number)[];
    meta?: any;
  }) => {
    const items = await Promise.all(
      ids.map(async (id) => {
        const res = await fetch(`${API_BASE_URL}/${resource}/${id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(meta?.headers || {}),
          },
        });
        const json = await handleResponse(res);
        return json.data as TData;
      })
    );

    return {
      data: items,
    };
  },

  custom: async <TData extends BaseRecord = BaseRecord, TQuery = unknown, TPayload = unknown>({
    url,
    method,
    payload,
    query,
    headers,
  }: CustomParams<TQuery, TPayload>): Promise<CustomResponse<TData>> => {
    const requestUrl = new URL(url, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

    if (query) {
      for (const [key, val] of Object.entries(query as Record<string, any>)) {
        if (val !== undefined && val !== null) {
          requestUrl.searchParams.append(key, String(val));
        }
      }
    }

    const res = await fetch(requestUrl.toString(), {
      method: method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(headers || {}),
      },
      body: payload ? JSON.stringify(payload) : undefined,
    });

    const json = await handleResponse(res);
    return {
      data: (json.data ?? json) as TData,
    };
  },
};
