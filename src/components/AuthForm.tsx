'use client';

import { FormEvent, ReactNode } from 'react';

interface AuthFormProps {
  title: string;
  email: string;
  password: string;
  onEmail: (value: string) => void;
  onPassword: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
  submitting: boolean;
  error: string | null;
  footer: ReactNode;
}

export function AuthForm({
  title,
  email,
  password,
  onEmail,
  onPassword,
  onSubmit,
  submitting,
  error,
  footer,
}: AuthFormProps) {
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-600">
            Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(event) => onEmail(event.target.value)}
            required
            className="input"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-600">
            Password
          </span>
          <input
            type="password"
            value={password}
            onChange={(event) => onPassword(event.target.value)}
            required
            minLength={6}
            className="input"
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {submitting ? 'Please wait...' : title}
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-500">{footer}</p>
    </div>
  );
}
