'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { AuthForm } from '../../components/AuthForm';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setSubmitting(false);
    }
  };

  return (
    <AuthForm
      title="Log in"
      email={email}
      password={password}
      onEmail={setEmail}
      onPassword={setPassword}
      onSubmit={handleSubmit}
      submitting={submitting}
      error={error}
      footer={
        <>
          No account?{' '}
          <Link href="/register" className="underline">
            Sign up
          </Link>
        </>
      }
    />
  );
}
