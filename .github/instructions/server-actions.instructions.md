---
description: Use this when implementing or modifying server actions and data mutations in the project.
---

# Server Actions Instructions

Server actions handle all data mutations in this application. Follow these patterns strictly to ensure consistency, type safety, and security.

## File Structure

- **File Name**: Always name server action files `actions.ts`
- **Location**: Colocate `actions.ts` in the same directory as the client component that calls it
- **Example**: If `dashboard/components/NewLinkForm.tsx` needs a server action, create `dashboard/components/actions.ts`

## Basic Pattern

```typescript
// app/dashboard/components/actions.ts
'use server';

import type { ReactNode } from 'react';
import { revalidatePath } from 'next/cache';
import { auth } from '@clerk/nextjs/server';
import { createLink } from '@/data/links';
import { linkSchema } from '@/lib/schemas';
import type { CreateLinkInput } from '@/lib/schemas';

interface ActionResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function createLinkAction(input: CreateLinkInput): Promise<ActionResult<typeof result>> {
  try {
    // 1. Validate input with Zod
    const validatedData = linkSchema.parse(input);

    // 2. Check for authenticated user
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: 'Unauthorized' };
    }

    // 3. Call data helper function (NOT direct Drizzle queries)
    const result = await createLink({
      userId,
      ...validatedData,
    });

    // 4. Revalidate cache if needed
    revalidatePath('/dashboard');

    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to create link:', error);
    return { success: false, error: 'Failed to create link' };
  }
}
```

## Key Requirements

### 1. Type Safety
- **Never use FormData type** - Define explicit TypeScript interfaces or use Zod schemas
- All input parameters must have explicit types
- Example:
  ```typescript
  interface CreateLinkInput {
    url: string;
    slug: string;
  }

  export async function createLink(input: CreateLinkInput) { ... }
  ```

### 2. Validation with Zod
- All server actions must validate input using Zod schemas
- Schemas should be stored in `lib/schemas.ts` or a similar location
- Example:
  ```typescript
  import { z } from 'zod';

  export const linkSchema = z.object({
    url: z.string().url(),
    slug: z.string().min(2).max(50),
  });
  ```

### 3. Authentication Check
- **First operation**: Check for authenticated user before ANY database operation
- Return an error object immediately if user is not authenticated
- Example:
  ```typescript
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized' };
  }
  ```

### 4. Data Helper Functions
- **Never use Drizzle directly** in server actions
- Import data helper functions from `/data` directory
- Helper functions wrap Drizzle queries and handle database logic
- Example: Use `createLink()` instead of direct Drizzle `db.insert()`

### 5. Calling from Client Components
- Use `'use client'` directive in components that call server actions
- Pass validated data (not FormData) to server actions
- Example:
  ```typescript
  'use client';

  import { createLinkAction } from './actions';

  export function NewLinkForm() {
    async function handleSubmit(formData: FormData) {
      const url = formData.get('url') as string;
      const slug = formData.get('slug') as string;

      await createLinkAction({ url, slug });
    }

    return <form onSubmit={handleSubmit}>...</form>;
  }
  ```

## Error Handling

```typescript
interface ActionResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function updateLinkAction(id: string, input: UpdateLinkInput): Promise<ActionResult<void>> {
  try {
    const validatedData = updateLinkSchema.parse(input);
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: 'Unauthorized' };
    }

    await updateLink(id, userId, validatedData);
    revalidatePath('/dashboard');

    return { success: true };
  } catch (error) {
    console.error('Failed to update link:', error);
    return { success: false, error: 'Failed to update link' };
  }
}
```

**Important**: Server actions must never throw errors directly. Instead, always catch errors and return an `ActionResult` object with `success: false` and an `error` message. This ensures client components can handle errors gracefully without dealing with thrown exceptions.

## Important Notes

- Server actions are marked with `'use server'` directive
- Always import from data helpers (`/data`), never directly use Drizzle
- Use `revalidatePath()` to refresh cached data after mutations
- Keep validation logic in Zod schemas, not in server action bodies
- Return data that can be serialized (no functions, Dates need conversion)
- **Never throw errors** - Always return an `ActionResult` object with `success` and `error` properties
- Wrap server actions in try-catch blocks to ensure all errors are caught and returned as `ActionResult` objects
