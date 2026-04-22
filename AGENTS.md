# Link Shortener Project - Agent Instructions

This document serves as the central reference for LLM agents working on this project. It establishes the coding standards, architectural patterns, and best practices that should be followed throughout development.

**NEVER USE `middleware.ts`** - This is deprecated in Next.js 16+ and specifically in this project. Use `proxy.ts` instead for any middleware-related functionality.

## Quick Start for AI Agents

When working on this project, follow these instructions in order of priority:

1. **Always enforce TypeScript strict mode** - No implicit `any` types, explicit annotations required
2. **Follow the established code structure** - Use the directory layout and conventions provided
3. **Maintain consistency** - Match existing code patterns and styles
4. **Prioritize accessibility and performance** - Security and user experience matter

## Technology Stack

- **Framework**: Next.js 16.2.4 (App Router)
- **Language**: TypeScript 5 (strict mode)
- **UI**: React 19 + Tailwind CSS 4 + shadcn/ui
- **Database**: Drizzle ORM + Neon PostgreSQL
- **Auth**: Clerk
- **Linting**: ESLint 9


## Key Principles

### 1. Type Safety First
- Every variable, function, and component must have explicit types
- Use TypeScript strict mode effectively
- Never use `any` type
- Leverage generic types for reusability

### 2. Clarity Over Cleverness
- Write code that is easy to understand
- Use clear, descriptive names
- Add comments that explain *why*, not *what*
- Keep functions focused and relatively short (< 50 lines)

### 3. Consistency
- Match existing code patterns
- Follow the established directory structure
- Use the same component conventions
- Maintain consistent naming throughout

### 4. Performance
- Use server components by default
- Optimize images with Next.js Image
- Implement code splitting with dynamic imports
- Avoid unnecessary re-renders with memo
- Keep bundle size small

### 5. Security
- Store secrets in environment variables
- Validate and sanitize user input
- Protect API endpoints with authentication
- Handle errors gracefully
- Never commit sensitive data

## Common Patterns

### Creating a New Component

```typescript
// ✓ Good
'use client';

import type { ReactNode } from 'react';
import { clsx } from 'clsx';

interface MyComponentProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function MyComponent({ title, description, children }: MyComponentProps) {
  return (
    <div className="p-4 bg-white rounded-lg shadow dark:bg-black">
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="text-gray-600 dark:text-gray-400">{description}</p>}
      {children}
    </div>
  );
}
```

### Creating a New API Route

```typescript
// ✓ Good - app/api/items/route.ts
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/db';
import { items } from '@/db/schema';

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) { 
      3
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userItems = await db.query.items.findMany({
      where: eq(items.userId, userId),
    });

    return NextResponse.json({ data: userItems });
  } catch (error) {
    console.error('Failed to fetch items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}
```

### Adding Database Schema

```typescript
// ✓ Good - db/schema.ts
import { pgTable, serial, varchar, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const items = pgTable('items', {
  id: serial('id').primaryKey(),
  userId: serial('user_id').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  clicks: integer('clicks').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Item = typeof items.$inferSelect;
export type NewItem = typeof items.$inferInsert;
```

## Running Quality Checks

```bash
# Lint the codebase
npm run lint

# Build the project
npm build

# Start development server
npm run dev
```

## When in Doubt

1. Check the relevant documentation file.
2. Look at existing code in the project for patterns
3. Follow TypeScript strict mode guidelines
4. Prioritize readability and maintainability
5. Ask clarifying questions about ambiguous requirements

## File Navigation

- **Configuration**: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `drizzle.config.ts`
- **App Code**: `app/` directory
- **Components**: `components/` directory (organized by category)
- **Database**: `db/` directory
- **Utilities**: `lib/` directory

---

**Last Updated**: April 2026  
**Project**: Link Shortener  
**Version**: 0.1.0
