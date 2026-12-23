'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useResendVerification } from '../../../../features/Auth/hooks/useResendVerification';

export default function Page() {
  const [identifier, setIdentifier] = useState('');
  const { mutate, isPending } = useResendVerification();

  useEffect(() => {
    setIdentifier(sessionStorage.getItem('verifyIdentifier') ?? '');
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-xl font-bold">Please verify your email</h1>
      <p>{identifier}</p>
      <button
        onClick={() => mutate({ identifier })}
        disabled={!identifier || isPending}
        className="bg-loly-pink text-white font-bold px-6 py-3 rounded-xl disabled:opacity-60"
      >
        {isPending ? 'Sending...' : 'Resend verification email'}
      </button>
      <Link href="/login" className="text-loly-blue">Back to Login</Link>
    </div>
  );
}