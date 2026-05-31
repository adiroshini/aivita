'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Heart } from 'lucide-react';

export default function RootPage() {
  const router = useRouter();
  const { isAuthenticated } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/dashboard');
      } else {
        router.replace('/auth/login');
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-violet-50">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative flex flex-col items-center gap-6 animate-fade-in">
        {/* Logo */}
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-2xl animate-float">
            <Heart size={44} className="text-white animate-heartbeat" fill="white" />
          </div>
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-400/20 to-violet-400/20 blur-xl animate-pulse-soft" />
        </div>

        {/* Brand */}
        <div className="text-center">
          <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
            AIVITA
          </h1>
          <p className="text-gray-500 text-lg mt-2 font-medium">Your AI Healthcare Companion</p>
        </div>

        {/* Tagline */}
        <div className="flex flex-col items-center gap-2 text-center max-w-xs">
          <p className="text-gray-400 text-sm">Caring for you and your family</p>
          <div className="flex gap-2 mt-2">
            {['Elderly Care', 'Family Safety', 'AI Powered'].map((tag) => (
              <span key={tag} className="px-3 py-1 bg-white/80 rounded-full text-xs font-semibold text-gray-600 border border-gray-100 shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Loading indicator */}
        <div className="flex gap-1.5 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-blue-400 animate-pulse-soft"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
