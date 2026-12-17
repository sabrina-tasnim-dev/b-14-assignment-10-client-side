export type ApiError = {
  message: string;
  code?: string;
  status?: number;
  fields?: Record<string, string>;
};

export type ApiResponse<T> = {
  data: T;
  message?: string;
  error?: ApiError;
};

export type Pagination = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type PaginatedResponse<T> = ApiResponse<
  Pagination & { items: T[] }
>;
