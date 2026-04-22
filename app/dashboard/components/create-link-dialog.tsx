'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CreateLinkModal } from './create-link-modal';

export function CreateLinkDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Create Link</Button>
      <CreateLinkModal open={isOpen} onOpenChange={setIsOpen} />
    </>
  );
}
