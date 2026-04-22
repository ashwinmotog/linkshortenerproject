---
description: Read this before implementing or modifying authentication in the project.
---
# Authentication Standards

## Overview

This project uses **Clerk** exclusively for all authentication. No other authentication methods should be implemented or used.

## Core Principles

1. **Clerk Only** - All authentication flows must use Clerk
2. **Modal-Based UI** - Sign in and sign up should always launch as modals
3. **Protected Routes** - Ensure sensitive pages require authentication
4. **Redirects** - Implement appropriate redirects based on user auth state

## Protected Routes

### Dashboard (`/dashboard`)
- **Status**: Required to be logged in
- **Behavior**: If user is not authenticated, redirect to homepage
- **Implementation**: Use Clerk's `auth()` server function or `useAuth()` hook to check authentication status

### Homepage (`/`)
- **Status**: Accessible to all, but shows different content
- **Behavior**: If user is logged in, redirect to `/dashboard`
- **Implementation**: Check auth status and redirect on the server side or with client-side logic

## Implementation Patterns

### Server-Side Protection (API Routes & Server Components)

```typescript
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardLayout() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/');
  }

  return (
    // Protected content
  );
}
```

### Client-Side Protection (Client Components)

```typescript
'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function ProtectedComponent() {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push('/');
    }
  }, [isLoaded, userId, router]);

  if (!isLoaded) return <div>Loading...</div>;

  return (
    // Protected content
  );
}
```

### Modal Sign In / Sign Up

Always use Clerk's built-in `<SignIn />` and `<SignUp />` components as modals:

```typescript
'use client';

import { SignIn } from '@clerk/nextjs';

export function AuthModal() {
  return (
    <SignIn 
      appearance={{
        elements: {
          rootBox: "flex justify-center items-center",
          card: "shadow-lg"
        }
      }}
    />
  );
}
```

## Environment Variables

Ensure these Clerk environment variables are set in `.env.local`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
```

## Best Practices

- Always check authentication status before exposing sensitive data
- Use `useAuth()` hook in client components; `auth()` function in server components
- Implement loading states while auth status is being determined
- Redirect users to appropriate pages based on their auth state
- Keep sign in/sign up modals accessible from the navbar or auth section
- Never store authentication tokens in local storage; Clerk handles this securely

---

**Last Updated**: April 2026  
**Related**: AGENTS.md, component guidelines
