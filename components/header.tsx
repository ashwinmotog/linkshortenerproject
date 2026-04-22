'use client';

import { useAuth } from '@clerk/nextjs';
import { SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';

export function Header() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return (
      <header className="p-4 flex justify-end gap-2 border-b border-border">
        <div className="w-10 h-10" />
      </header>
    );
  }

  return (
    <header className="p-4 flex justify-end gap-2 border-b border-border">
      {!isSignedIn ? (
        <>
          <SignInButton mode="modal">
            <Button variant="ghost">Sign In</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button>Sign Up</Button>
          </SignUpButton>
        </>
      ) : (
        <UserButton />
      )}
    </header>
  );
}
