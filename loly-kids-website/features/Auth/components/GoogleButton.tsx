'use client';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { useGoogleSignIn } from '../hooks/useGoogleSignIn';

export default function GoogleButton() {
  const t = useTranslations('Auth');
  const { mutate } = useGoogleSignIn();

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
      <div className="flex justify-center mt-4">
        <GoogleLogin
          onSuccess={({ credential }) => credential && mutate({ idToken: credential })}
          onError={() => toast.error(t('googleSignInFailed'))}
        />
      </div>
    </GoogleOAuthProvider>
  );
}
