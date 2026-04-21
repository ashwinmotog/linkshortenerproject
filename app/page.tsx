'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

const features: Feature[] = [
  {
    title: 'Fast URL Shortening',
    description: 'Convert long, complex URLs into short, memorable links in seconds.',
    icon: '⚡',
  },
  {
    title: 'Click Analytics',
    description: 'Track every click on your shortened links with detailed analytics.',
    icon: '📊',
  },
  {
    title: 'Easy Management',
    description: 'Organize, edit, and manage all your shortened links from one dashboard.',
    icon: '📋',
  },
  {
    title: 'Custom Aliases',
    description: 'Create custom short URLs that are easy to remember and share.',
    icon: '🏷️',
  },
  {
    title: 'QR Codes',
    description: 'Generate QR codes for your shortened links for easy mobile sharing.',
    icon: '📱',
  },
  {
    title: 'Secure & Reliable',
    description: 'Your links are safely stored and always available with 99.9% uptime.',
    icon: '🔒',
  },
];

export default function Home() {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();
  const [showSignIn, setShowSignIn] = useState(false);

  useEffect(() => {
    if (isLoaded && userId) {
      router.push('/dashboard');
    }
  }, [userId, isLoaded, router]);

  if (!isLoaded) {
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            LinkShortener
          </div>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              onClick={() => router.push('/sign-in')}
            >
              Sign In
            </Button>
            <Button
              onClick={() => router.push('/sign-up')}
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Shorten Your Links,{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Amplify Your Reach
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Create memorable short links, track their performance, and maximize your online presence with our powerful URL shortening platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-base font-semibold"
              onClick={() => router.push('/sign-up')}
            >
              Start for Free
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base font-semibold"
              onClick={() => router.push('/sign-in')}
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Everything you need to shorten, track, and manage your links
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow border-slate-200 dark:border-slate-800"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
            Ready to Shorten Your Links?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-10">
            Join thousands of users who are already using LinkShortener to create and track their URLs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-base font-semibold"
              onClick={() => router.push('/sign-up')}
            >
              Sign Up Free
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base font-semibold"
              onClick={() => router.push('/sign-in')}
            >
              Already have an account? Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="text-slate-600 dark:text-slate-400 text-sm">
              © 2026 LinkShortener. All rights reserved.
            </div>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <Link
                href="#"
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm"
              >
                Privacy
              </Link>
              <Link
                href="#"
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm"
              >
                Terms
              </Link>
              <Link
                href="#"
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
