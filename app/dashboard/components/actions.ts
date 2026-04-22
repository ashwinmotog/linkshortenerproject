'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@clerk/nextjs/server';
import { createLink, updateLink, deleteLink } from '@/data/links';
import { createLinkSchema, editLinkSchema, deleteLinkSchema, type CreateLinkInput, type EditLinkInput, type DeleteLinkInput } from '@/lib/schemas';

interface ActionResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function createLinkAction(input: CreateLinkInput): Promise<ActionResult<unknown>> {
  try {
    // 1. Validate input with Zod
    const validatedData = createLinkSchema.parse(input);

    // 2. Check for authenticated user
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: 'Unauthorized' };
    }

    // 3. Call data helper function
    const result = await createLink({
      userId,
      ...validatedData,
    });

    // 4. Revalidate cache
    revalidatePath('/dashboard');

    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to create link:', error);
    if (error instanceof Error) {
      if (error.message.includes('unique constraint')) {
        return { success: false, error: 'Short code already in use' };
      }
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to create link' };
  }
}

export async function editLinkAction(input: EditLinkInput): Promise<ActionResult<unknown>> {
  try {
    // 1. Validate input with Zod
    const validatedData = editLinkSchema.parse(input);

    // 2. Check for authenticated user
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: 'Unauthorized' };
    }

    // 3. Call data helper function
    const result = await updateLink({
      id: validatedData.id,
      userId,
      url: validatedData.url,
      shortCode: validatedData.shortCode,
    });

    // 4. Revalidate cache
    revalidatePath('/dashboard');

    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to update link:', error);
    if (error instanceof Error) {
      if (error.message.includes('unique constraint')) {
        return { success: false, error: 'Short code already in use' };
      }
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to update link' };
  }
}

export async function deleteLinkAction(input: DeleteLinkInput): Promise<ActionResult<void>> {
  try {
    // 1. Validate input with Zod
    const validatedData = deleteLinkSchema.parse(input);

    // 2. Check for authenticated user
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: 'Unauthorized' };
    }

    // 3. Call data helper function
    await deleteLink({
      id: validatedData.id,
      userId,
    });

    // 4. Revalidate cache
    revalidatePath('/dashboard');

    return { success: true };
  } catch (error) {
    console.error('Failed to delete link:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to delete link' };
  }
}
