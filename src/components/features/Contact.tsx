'use client';

import { personalInfo } from '@/data/profile/personal-info';
import GlassCard from '../tools/GlassCard';
import { Mail, Github, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Contact = () => {
    const iconMap = {
        email: Mail,
        github: Github,
        linkedin: Linkedin,
        instagram: Instagram
    };

    return (
        <section
            id="contact"
            className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative"
            style={{ zIndex: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <GlassCard className="p-8 sm:p-12 lg:p-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div
                        >
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--color-accent)' }}>
                                Let&apos;s build something amazing together
                            </h2>
                            <p className="text-lg leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                                Have a project in mind? I&apos;m always excited to collaborate on innovative ideas and bring creative visions to life.
                            </p>
                        </div>

                        <div
                            className="space-y-4"
                        >
                            {personalInfo.contact.map((contact, index) => {
                                const IconComponent = iconMap[contact.type as keyof typeof iconMap];
                                return (
                                    <a
                                        key={contact.type}
                                        href={contact.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block"
                                    >
                                        <GlassCard className="px-6 py-4 transition-all hover:scale-102 hover:translate-x-1" style={{ borderColor: 'var(--color-accent)' }}>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <IconComponent style={{ color: 'var(--color-accent)' }} size={20} />
                                                    <span className="font-medium capitalize text-lg" style={{ color: 'var(--color-foreground)' }}>{contact.type}</span>
                                                </div>
                                                <div className="transition-transform group-hover:translate-x-1">
                                                    <ArrowRight style={{ color: 'var(--color-accent)' }} size={16} />
                                                </div>
                                            </div>
                                        </GlassCard>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    )
}

export default Contact
