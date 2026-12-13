'use client';

import GlassCard from '@/components/tools/GlassCard';
import { personalInfo } from '@/data/profile/personal-info';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { privacyPolicyData } from '@/data/legal/privacy-policy';

export default function PrivacyPolicyContent() {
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
                            {privacyPolicyData.title}
                        </h1>

                        <div className="space-y-6 text-theme-muted">
                            {privacyPolicyData.sections.map((section, index) => (
                                <section key={index}>
                                    <h2 className="text-xl font-semibold mb-3 !text-[var(--color-heading)]">
                                        {section.heading}
                                    </h2>
                                    {section.content.map((paragraph, pIndex) => (
                                        <p key={pIndex} className="mb-2">
                                            {paragraph}
                                        </p>
                                    ))}

                                    {section.list && (
                                        <ul className="list-disc pl-5 space-y-2">
                                            {section.list.map((item, lIndex) => (
                                                <li key={lIndex} dangerouslySetInnerHTML={{ __html: item }} className="[&>a]:underline [&>a]:underline-offset-4 [&>a]:decoration-[var(--color-accent)]/30 hover:[&>a]:decoration-[var(--color-accent)] transition-all" />
                                            ))}
                                        </ul>
                                    )}

                                    {/* Specific hardcoded logic for Cookie Policy link in section 4 */}
                                    {section.heading.includes('Cookies') && (
                                        <p className="mt-2">
                                            For detailed information about the cookies we use, please see our <Link href="/cookie-policy" prefetch={false} className="hover:text-[var(--color-accent)] underline underline-offset-4 decoration-[var(--color-accent)]/30 hover:decoration-[var(--color-accent)] transition-all" style={{ color: 'var(--color-accent)' }}>Cookie Policy</Link>.
                                        </p>
                                    )}

                                    {/* Link for contact section */}
                                    {section.heading.includes('Contact') && (
                                        <p className="mt-2">
                                            <Link prefetch={false} href={`mailto:${personalInfo.contact.find(c => c.type === 'email')?.link.replace('mailto:', '')}`} className="hover:text-[var(--color-accent)] underline underline-offset-4 decoration-[var(--color-accent)]/30 hover:decoration-[var(--color-accent)] transition-all" style={{ color: 'var(--color-accent)' }}>
                                                {personalInfo.contact.find(c => c.type === 'email')?.link.replace('mailto:', '')}
                                            </Link>
                                        </p>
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
