'use client';

import { Home } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#020617' }}>
      {/* Static background particles */}
      <div className="absolute inset-0">
        {[
          { left: 15, top: 25 },
          { left: 85, top: 15 },
          { left: 45, top: 75 },
          { left: 75, top: 45 },
          { left: 25, top: 85 },
          { left: 65, top: 25 },
          { left: 35, top: 55 },
          { left: 55, top: 35 },
          { left: 5, top: 65 },
          { left: 95, top: 75 },
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
          />
        ))}
      </div>

      <div className="text-center relative z-10 px-4">
        <div className="mb-8">
          <div className="text-8xl sm:text-9xl font-bold text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text mb-4">
            404
          </div>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6"></div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-white/60 text-lg max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        <div className="flex justify-center">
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