---
description: Read this file before creating or modifying UI components in the project.
---
# UI Components Standards

## Overview

This project uses **shadcn/ui** exclusively for all UI components. No custom components should be created. All user interface elements must leverage the existing shadcn/ui component library.

## Core Principles

1. **shadcn/ui Only** - Always use shadcn/ui components for UI elements
2. **No Custom Components** - Do not create custom component replacements
3. **Consistent Styling** - Use Tailwind CSS with shadcn/ui's design system
4. **Composition Over Customization** - Combine components rather than modifying them

## Available Components

When building UI, check the `components/ui/` directory for available shadcn/ui components. Common components include:
- `Button` - For all interactive buttons
- `Card` - For content containers
- `Dialog` / `Sheet` - For modals and overlays
- `Input` - For text input fields
- `Select` - For dropdown selections
- `Tabs` - For tabbed content
- `Toast` / `Toaster` - For notifications

## Implementation Pattern

### ✓ Good - Using shadcn/ui Components

```typescript
'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export function MyFeature() {
  return (
    <Card className="p-6">
      <Input placeholder="Enter text..." />
      <Button className="mt-4">Submit</Button>
    </Card>
  );
}
```

### ✗ Wrong - Creating Custom Components

```typescript
// DO NOT DO THIS
export function CustomButton({ children }: { children: string }) {
  return <button className="px-4 py-2 bg-blue-600">{children}</button>;
}
```

## Adding New Components

If a needed shadcn/ui component is not yet in the project:

1. Install it using the shadcn/ui CLI:
   ```bash
   npx shadcn-ui@latest add [component-name]
   ```
2. It will be added to `components/ui/`
3. Import and use it in your application

## Styling Guidelines

- Use Tailwind CSS classes provided by shadcn/ui
- Leverage the design tokens and color system
- Apply dark mode support through Tailwind's dark mode utilities
- Never write custom CSS for component styling

## References

- shadcn/ui Documentation: https://ui.shadcn.com
- Component Gallery: https://ui.shadcn.com/docs/components
