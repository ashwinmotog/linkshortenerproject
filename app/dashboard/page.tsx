'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card } from '@/components/ui/card';

export default function DashboardPage() {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push('/');
    }
  }, [userId, isLoaded, router]);

  if (!isLoaded) {
    return null;
  }

  return (
    <div className="flex-1 p-6">
      <Card className="p-6">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your link management dashboard.
        </p>
      </Card>
    </div>
  );
}
