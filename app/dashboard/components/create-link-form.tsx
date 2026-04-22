'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createLinkAction } from './actions';
import type { CreateLinkInput } from '@/lib/schemas';

interface CreateLinkFormProps {
  onSuccess?: () => void;
}

export function CreateLinkForm({ onSuccess }: CreateLinkFormProps) {
  const [url, setUrl] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const input: CreateLinkInput = {
        url,
        ...(shortCode && { shortCode }),
      };

      const result = await createLinkAction(input);

      if (!result.success) {
        setError(result.error || 'Failed to create link');
        return;
      }

      // Reset form
      setUrl('');
      setShortCode('');

      // Call callback if provided
      onSuccess?.();
    } catch (err) {
      console.error('Error creating link:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="url" className="text-sm font-medium">
          Original URL
        </label>
        <Input
          id="url"
          type="url"
          placeholder="https://example.com/very/long/url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="shortCode" className="text-sm font-medium">
          Short Code (my-link) <span className="text-muted-foreground font-normal">optional</span>
        </label>
        <Input
          id="shortCode"
          type="text"
          placeholder="my-link"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
          disabled={isLoading}
        />
        <p className="text-xs text-muted-foreground">
          Use letters, numbers, hyphens, and underscores only. Leave blank for auto-generated code
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 dark:bg-red-950 p-3 text-sm text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Creating...' : 'Create Link'}
      </Button>
    </form>
  );
}
