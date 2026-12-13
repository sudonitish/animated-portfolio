'use client';

import { personalInfo } from '@/data/profile/personal-info';
import { START_YEAR } from '@/data/config/constants';
import GlassCard from '../tools/GlassCard';
import Link from 'next/link';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();


  return (
    <footer
      className="w-full relative z-10 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.45)]"
    >
      {/* Blur layer - Matches GlassCard exactly but no rounded corners */}
      <div
        className="
          absolute inset-0
          backdrop-blur-md saturate-100
          bg-[rgba(17,25,40,0)]
          pointer-events-none
        "
      />

      {/* Glass rim - Top border only */}
      <div
        className="absolute inset-x-0 top-0 h-px w-full pointer-events-none"
        style={{ backgroundColor: 'var(--color-glassBorder)' }}
      />

      {/* Inner refracted edge - Matches GlassCard shadow */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />

      {/* Content Container */}
      <div className="relative z-10 w-full py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <div className="text-center md:text-left font-medium" style={{ color: 'var(--color-subheading)' }}>
            <p>© {START_YEAR === currentYear ? START_YEAR : `${START_YEAR} - ${currentYear}`} {personalInfo.name}. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {[
              { name: "Privacy Policy", path: "/privacy-policy" },
              { name: "Terms of Service", path: "/terms-of-service" },
              { name: "Cookie Policy", path: "/cookie-policy" },
              { name: "Accessibility", path: "/accessibility-statement" }
            ].map((link) => (
              <Link
                key={link.path}
                href={link.path}
                prefetch={false}
                className="transition-all duration-300 relative group"
                style={{ color: 'var(--color-bodyText)' }}
              >
                <span className="relative z-10 group-hover:text-[var(--color-accent)] transition-colors">
                  {link.name}
                </span>
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>


        </div>
      </div>
    </footer>
  );
}