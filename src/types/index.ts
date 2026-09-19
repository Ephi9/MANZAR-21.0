export enum PerformanceMode {
  CINEMATIC = 'CINEMATIC',
  BALANCED = 'BALANCED',
  PERFORMANCE = 'PERFORMANCE',
}

export interface ManzarTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
    muted: string;
  };
}

export type ActionResponse<T = undefined> = {
  success: boolean;
  data?: T;
  error?: string;
};

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  metadata: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
