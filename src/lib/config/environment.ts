const DEFAULT_API_BASE_URL = "http://localhost:8080/api";
const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

export const environment = {
  apiBaseUrl:
    configuredApiBaseUrl?.replace(/\/+$/, "") || DEFAULT_API_BASE_URL,
} as const;
