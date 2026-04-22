'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { deleteLinkAction } from './actions';
import type { Link } from '@/db/schema';

interface DeleteLinkDialogProps {
  link: Link;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSuccess?: () => void;
}

export function DeleteLinkDialog({ link, open: controlledOpen, onOpenChange, onSuccess }: DeleteLinkDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Support both controlled and uncontrolled modes
  const isOpen = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setIsOpen = (newOpen: boolean) => {
    onOpenChange?.(newOpen);
    setUncontrolledOpen(newOpen);
  };

  const handleDelete = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const result = await deleteLinkAction({ id: link.id });

      if (!result.success) {
        setError(result.error || 'Failed to delete link');
        return;
      }

      setIsOpen(false);
      onSuccess?.();
    } catch (err) {
      console.error('Error deleting link:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Delete Short Link</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this link? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="rounded-md bg-gray-50 dark:bg-gray-900 p-3 space-y-2">
            <p className="text-sm font-medium">Short Code:</p>
            <p className="font-mono text-sm text-gray-600 dark:text-gray-400">
              {link.shortCode}
            </p>
            <p className="text-sm font-medium mt-2">Original URL:</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 break-all">
              {link.url}
            </p>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 dark:bg-red-950 p-3 text-sm text-red-800 dark:text-red-200">
              {error}
            </div>
          )}

          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isLoading}
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
