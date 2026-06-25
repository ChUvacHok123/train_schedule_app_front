import { AuthResponse, Train, TrainInput } from './types';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (!response.ok) {
    throw new Error(await extractError(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

async function extractError(response: Response): Promise<string> {
  try {
    const data = await response.json();
    if (Array.isArray(data.message)) {
      return data.message.join(', ');
    }
    return data.message ?? 'Request failed';
  } catch {
    return 'Request failed';
  }
}

export function login(email: string, password: string): Promise<AuthResponse> {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function register(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function getTrains(): Promise<Train[]> {
  return request<Train[]>('/trains');
}

export function createTrain(input: TrainInput, token: string): Promise<Train> {
  return request<Train>(
    '/trains',
    { method: 'POST', body: JSON.stringify(input) },
    token,
  );
}

export function updateTrain(
  id: string,
  input: TrainInput,
  token: string,
): Promise<Train> {
  return request<Train>(
    `/trains/${id}`,
    { method: 'PATCH', body: JSON.stringify(input) },
    token,
  );
}

export function deleteTrain(id: string, token: string): Promise<void> {
  return request<void>(`/trains/${id}`, { method: 'DELETE' }, token);
}
