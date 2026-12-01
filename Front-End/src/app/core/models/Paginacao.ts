export interface PaginacaoRequest {
  page: number;
  pageSize: number;
}

export interface PaginacaoResponse<T> {
  items: T[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

