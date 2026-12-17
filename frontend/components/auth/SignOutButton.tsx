'use client';

import { signOutAndRedirect } from '@/lib/auth/cognito';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export function SignOutButton() {
  const router = useRouter();

  return (
    <Button variant="ghost" size="sm" onClick={() => void signOutAndRedirect(router)}>
      Sign out
    </Button>
  );
}
