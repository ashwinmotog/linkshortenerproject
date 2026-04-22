'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { editLinkAction } from './actions';
import type { EditLinkInput } from '@/lib/schemas';
import type { Link } from '@/db/schema';

interface EditLinkFormProps {
  link: Link;
  onSuccess?: () => void;
}

export function EditLinkForm({ link, onSuccess }: EditLinkFormProps) {
  const [url, setUrl] = useState(link.url);
  const [shortCode, setShortCode] = useState(link.shortCode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const input: EditLinkInput = {
        id: link.id,
        url: url !== link.url ? url : undefined,
        shortCode: shortCode !== link.shortCode ? shortCode : undefined,
      };

      // Only submit if there are changes
      if (input.url === undefined && input.shortCode === undefined) {
        setError('No changes to save');
        setIsLoading(false);
        return;
      }

      const result = await editLinkAction(input);

      if (!result.success) {
        setError(result.error || 'Failed to update link');
        return;
      }

      // Call callback if provided
      onSuccess?.();
    } catch (err) {
      console.error('Error updating link:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="edit-url" className="text-sm font-medium">
          Original URL
        </label>
        <Input
          id="edit-url"
          type="url"
          placeholder="https://example.com/very/long/url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="edit-shortCode" className="text-sm font-medium">
          Short Code
        </label>
        <Input
          id="edit-shortCode"
          type="text"
          placeholder="my-link"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
          disabled={isLoading}
          required
        />
        <p className="text-xs text-muted-foreground">
          Use letters, numbers, hyphens, and underscores only
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 dark:bg-red-950 p-3 text-sm text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      <div className="flex gap-2">
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
