'use client';

import { useEffect } from 'react';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useClerk } from '@clerk/nextjs';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Home() {
  const { userId, isLoaded } = useAuth();
  const { session } = useClerk();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && userId) {
      router.push('/dashboard');
    }
  }, [userId, isLoaded, router]);

  useEffect(() => {
    if (session && !userId) {
      // Session exists but useAuth hasn't updated yet, wait a moment and redirect
      const timer = setTimeout(() => {
        router.push('/dashboard');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [session, userId, router]);

  if (!isLoaded) {
    return null;
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight">
            Welcome to Link Shortener
          </h1>
          <p className="max-w-md text-lg leading-8 text-muted-foreground">
            Create, manage, and track your shortened links with ease.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Button
            asChild
            size="lg"
            className="md:w-[158px]"
          >
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </Button>
        </div>
      </main>
    </div>
  );
}
