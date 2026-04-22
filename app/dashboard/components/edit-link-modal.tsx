'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { EditLinkForm } from './edit-link-form';
import type { Link } from '@/db/schema';

interface EditLinkModalProps {
  link: Link;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function EditLinkModal({ link, open: controlledOpen, onOpenChange }: EditLinkModalProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);

  // Support both controlled and uncontrolled modes
  const isOpen = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setIsOpen = (newOpen: boolean) => {
    onOpenChange?.(newOpen);
    setUncontrolledOpen(newOpen);
  };

  const handleFormSuccess = () => {
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Short Link</DialogTitle>
          <DialogDescription>
            Update the URL or short code for this link
          </DialogDescription>
        </DialogHeader>
        <EditLinkForm link={link} onSuccess={handleFormSuccess} />
      </DialogContent>
    </Dialog>
  );
}
