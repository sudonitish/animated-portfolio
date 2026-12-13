'use client';

import { Home, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#020617' }}>
      {/* Static background particles */}
      <div className="absolute inset-0">
        {[
          { left: 20, top: 30 },
          { left: 80, top: 20 },
          { left: 40, top: 70 },
          { left: 70, top: 50 },
          { left: 30, top: 80 },
          { left: 60, top: 30 },
          { left: 10, top: 60 },
          { left: 90, top: 40 },
          { left: 50, top: 10 },
          { left: 25, top: 90 },
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-400/30 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
          />
        ))}
      </div>

      <div className="text-center relative z-10 px-4">
        <div className="mb-8">
          <div className="text-8xl sm:text-9xl font-bold text-transparent bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text mb-4">
            500
          </div>
          <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-6"></div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Something went wrong!
          </h1>
          <p className="text-white/60 text-lg max-w-md mx-auto">
            An unexpected error occurred. Please try again or return to the homepage.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={reset}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm border border-white/20 rounded-xl hover:from-red-500/30 hover:to-orange-500/30 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-400/10 to-orange-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <RefreshCw className="w-6 h-6 text-red-400 group-hover:text-red-300 transition-colors duration-300" />
            <span className="text-lg font-medium bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent group-hover:from-red-300 group-hover:to-orange-300 transition-all duration-300">
              Try Again
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          </button>

          <Link
            href="/"
            prefetch={false}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-xl hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Home className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
            <span className="text-lg font-medium bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-purple-300 transition-all duration-300">
              Return Home
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          </Link>
        </div>
      </div>
    </div>
  );
}