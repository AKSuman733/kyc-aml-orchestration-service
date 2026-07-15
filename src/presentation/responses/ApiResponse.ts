export interface ApiResponse<T> {
  success: boolean;
  correlationId: string;
  data: T;
}

