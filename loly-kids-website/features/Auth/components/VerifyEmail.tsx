'use client';
import Link from 'next/link';

import { useVerifyEmail } from '../hooks/useVerifyEmail';
import { toError } from '../../../lib/errors';
import LolyLogo from '../../../components/LolyLogo';

export default function VerifyEmail({ token }: { token?: string }) {
  const { mutate, error, isPending, isSuccess } = useVerifyEmail();
  const err = error ? toError(error) : null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border-t-8 border-loly-pink text-center space-y-4">
        <LolyLogo />
        <h1 className="text-xl font-bold font-serif">Verify your email</h1>

        {token ? (
          <button
            type="button"
            onClick={() => mutate({ token })}
            disabled={isPending || isSuccess}
            className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl disabled:opacity-60"
          >
            {isPending ? 'Verifying...' : 'Verify Email'}
          </button>
        ) : (
          <p className="text-red-500">This verification link is invalid.</p>
        )}

        {err && <p className="text-sm text-red-500">{err.fields.token ?? err.message}</p>}

        <Link href="/login" className="block text-loly-blue font-bold">
          Back to Login
        </Link>
      </div>
    </div>
  );
}