import { useMutation } from '@tanstack/react-query';

import { authClient } from '@/lib/auth-client';

async function signInWithGoogle() {
  const { error } = await authClient.signIn.social({
    provider: 'google',
    callbackURL: '/profile',
  });

  if (error) {
    throw new Error(error.message ?? 'Google sign in failed');
  }
}

export function useGoogleSignIn() {
  return useMutation({ mutationFn: signInWithGoogle, networkMode: 'always' });
}
