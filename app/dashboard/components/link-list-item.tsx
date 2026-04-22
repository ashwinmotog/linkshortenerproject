'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';
import { EditLinkModal } from './edit-link-modal';
import { DeleteLinkDialog } from './delete-link-dialog';
import type { Link } from '@/db/schema';

interface LinkListItemProps {
  link: Link;
}

export function LinkListItem({ link }: LinkListItemProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <>
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Short Code
              </p>
              <p className="font-mono font-bold text-lg break-all">
                {link.shortCode}
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              {formatDate(link.createdAt)}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Original URL
            </p>
            <p className="text-sm break-all text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.url}
              </a>
            </p>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsEditOpen(true)}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => setIsDeleteOpen(true)}
            >
              Delete
            </Button>
          </div>
        </div>
      </Card>

      <EditLinkModal
        link={link}
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
      />

      <DeleteLinkDialog
        link={link}
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
      />
    </>
  );
}
