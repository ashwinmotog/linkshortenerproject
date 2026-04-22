import { db } from '@/db';
import { shortened_links } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import type { NewLink } from '@/db/schema';
import { generateShortCode } from '@/lib/utils';

export async function getUserLinks(userId: string) {
  try {
    const links = await db
      .select()
      .from(shortened_links)
      .where(eq(shortened_links.userId, userId))
      .orderBy(desc(shortened_links.updatedAt));
    return links;
  } catch (error) {
    console.error('Failed to fetch user links:', error);
    throw error;
  }
}

export async function createLink(input: {
  userId: string;
  url: string;
  shortCode?: string;
}): Promise<typeof shortened_links.$inferSelect> {
  try {
    const newLink: NewLink = {
      userId: input.userId,
      url: input.url,
      shortCode: input.shortCode || generateShortCode(),
    };

    const [createdLink] = await db
      .insert(shortened_links)
      .values(newLink)
      .returning();

    if (!createdLink) {
      throw new Error('Failed to create link');
    }

    return createdLink;
  } catch (error) {
    console.error('Failed to create link:', error);
    throw error;
  }
}

export async function updateLink(input: {
  id: number;
  userId: string;
  url?: string;
  shortCode?: string;
}): Promise<typeof shortened_links.$inferSelect> {
  try {
    const [updatedLink] = await db
      .update(shortened_links)
      .set({
        ...(input.url && { url: input.url }),
        ...(input.shortCode && { shortCode: input.shortCode }),
        updatedAt: new Date(),
      })
      .where(
        eq(shortened_links.id, input.id)
      )
      .returning();

    if (!updatedLink) {
      throw new Error('Failed to update link');
    }

    return updatedLink;
  } catch (error) {
    console.error('Failed to update link:', error);
    throw error;
  }
}

export async function deleteLink(input: {
  id: number;
  userId: string;
}): Promise<void> {
  try {
    await db
      .delete(shortened_links)
      .where(
        eq(shortened_links.id, input.id)
      );
  } catch (error) {
    console.error('Failed to delete link:', error);
    throw error;
  }
}

export async function getLinkByShortCode(shortCode: string): Promise<typeof shortened_links.$inferSelect | undefined> {
  try {
    const [link] = await db
      .select()
      .from(shortened_links)
      .where(eq(shortened_links.shortCode, shortCode));

    return link;
  } catch (error) {
    console.error('Failed to fetch link by shortcode:', error);
    throw error;
  }
}

