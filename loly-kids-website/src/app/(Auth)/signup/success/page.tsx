import Link from 'next/link';
import { CheckCircle2, Mail } from 'lucide-react';
import LolyLogo from '../../../../../components/LolyLogo';

export default function SignupSuccessPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="ltr">
      <section className="w-full max-w-md rounded-3xl border-t-8 border-loly-pink bg-white p-8 text-center shadow-xl">
        <div className="mb-8">
          <LolyLogo />
        </div>

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-500">
          <CheckCircle2 size={48} aria-hidden="true" />
        </div>

        <h1 className="mb-3 font-serif text-2xl font-bold text-gray-800">Account Created Successfully!</h1>
        <p className="mb-6 leading-relaxed text-gray-600">
          Welcome to Loly Kids! We sent you an email with a link to verify your account. Please check your inbox to finish setting up your account.
        </p>

        <div className="mb-8 flex items-center justify-center gap-2 rounded-2xl bg-loly-pink/10 p-4 text-sm text-gray-600">
          <Mail className="shrink-0 text-loly-pink" size={20} aria-hidden="true" />
          <span>Can&apos;t find it? Check your spam folder too.</span>
        </div>

        <Link
          href="/login"
          className="block w-full rounded-xl bg-loly-blue py-3 font-serif font-bold text-white shadow-lg transition-colors hover:opacity-90"
        >
          Go to Login
        </Link>
      </section>
    </main>
  );
}
