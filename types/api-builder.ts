export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type RequestConfigTab = "params" | "headers" | "body";

export interface KeyValueRow {
  id: string;
  key: string;
  value: string;
}

export interface ApiRequestPayload {
  method: HttpMethod;
  url: string;
  headers: Record<string, string>;
  params: Record<string, string>;
  body?: unknown;
}

export interface ApiResponseData {
  status: number;
  statusText?: string;
  responseTime: number;
  body: unknown;
  isJson: boolean;
}
