'use client';

import GlassCard from '@/components/tools/GlassCard';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { cookiePolicyData } from '@/data/legal/cookie-policy';

export default function CookiePolicyContent() {
    return (
        <div className="min-h-screen pt-12 md:pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/"
                    prefetch={false}
                    className="inline-flex items-center gap-2 text-sm text-theme-muted hover:text-theme-foreground transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Portfolio
                </Link>

                <GlassCard className="p-8 md:p-12">
                    <div className="text-sm md:text-base leading-relaxed">
                        <h1 className="text-3xl md:text-4xl font-bold mb-8 !text-[var(--color-heading)]">
                            {cookiePolicyData.title}
                        </h1>

                        <div className="space-y-6 text-theme-muted">
                            {cookiePolicyData.sections.map((section, index) => (
                                <section key={index}>
                                    <h2 className="text-xl font-semibold mb-3 !text-[var(--color-heading)]">
                                        {section.heading}
                                    </h2>
                                    {section.content.map((paragraph, pIndex) => (
                                        <p key={pIndex} className="mb-2">
                                            {/* Handles the specific aboutcookies.org links using dangerouslySetInnerHTML */}
                                            {section.heading.includes('Managing') ? (
                                                <span dangerouslySetInnerHTML={{ __html: paragraph }} className="[&>a]:underline [&>a]:underline-offset-4 [&>a]:decoration-[var(--color-accent)]/30 hover:[&>a]:decoration-[var(--color-accent)] transition-all" />
                                            ) : (
                                                paragraph
                                            )}
                                        </p>
                                    ))}

                                    {section.list && (
                                        <ul className="list-disc pl-5 space-y-2">
                                            {section.list.map((item, lIndex) => (
                                                <li key={lIndex} dangerouslySetInnerHTML={{ __html: item }} className="[&>a]:underline [&>a]:underline-offset-4 [&>a]:decoration-[var(--color-accent)]/30 hover:[&>a]:decoration-[var(--color-accent)] transition-all" />
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            ))}

                            <div className="pt-8 text-xs md:text-sm text-theme-muted/60 border-t border-white/10 mt-8">
                                Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
