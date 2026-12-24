import { API_URL, authClient } from '@/lib/auth-client';

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH';
  body?: unknown;
  signal?: AbortSignal;
};

type ErrorBody = { error?: string; message?: string; code?: string };

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function requestApi<T>(
  path: string,
  { method = 'GET', body, signal }: RequestOptions = {},
): Promise<T> {
  const hasBody = body !== undefined;
  const response = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    credentials: 'omit',
    headers: {
      Cookie: authClient.getCookie(),
      ...(hasBody && { 'Content-Type': 'application/json' }),
    },
    body: hasBody ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error: ErrorBody = await response.json().catch(() => ({}));

    throw new ApiError(
      error.message ?? error.error ?? 'Request failed',
      response.status,
      error.code,
    );
  }

  return response.json();
}
