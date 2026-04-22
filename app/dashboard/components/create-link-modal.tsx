'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CreateLinkForm } from './create-link-form';

interface CreateLinkModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CreateLinkModal({ open: controlledOpen, onOpenChange }: CreateLinkModalProps) {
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
          <DialogTitle>Create a New Short Link</DialogTitle>
          <DialogDescription>
            Shorten a long URL to make it easier to share
          </DialogDescription>
        </DialogHeader>
        <CreateLinkForm onSuccess={handleFormSuccess} />
      </DialogContent>
    </Dialog>
  );
}
