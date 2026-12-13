'use client';

import { personalInfo } from '@/data/profile/personal-info';
import GlassCard from '../tools/GlassCard';
import { Building2 } from 'lucide-react';

const About = () => {
    return (
        <section
            id="about"
            className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative"
            style={{ zIndex: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <GlassCard className="p-8 sm:p-12">
                    <div
                        className="mb-12 text-center"
                    >
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--color-foreground)' }}>Professional Journey</h2>
                        <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--color-foreground)' }}>
                            A timeline of my growth, challenges, and milestones in the world of software development.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div
                            className="absolute left-[21px] sm:left-1/2 top-4 bottom-4 w-[2px] sm:-ml-[1px]"
                            style={{
                                background: 'linear-gradient(180deg, transparent, var(--color-accent) 10%, var(--color-accent) 90%, transparent)',
                                opacity: 0.3
                            }}
                        />

                        <div className="space-y-12">
                            {personalInfo.experience.map((exp, index) => (
                                <ExperienceItem key={index} exp={exp} index={index} />
                            ))}
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    )
}

const ExperienceItem = ({ exp, index }: { exp: { company: string; position: string; duration: string; description: string }; index: number }) => {
    const isEven = index % 2 === 0;

    return (
        <div
            className={`relative flex flex-col sm:flex-row gap-8 sm:gap-16 group w-full pl-12 sm:pl-0 ${isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
        >
            {/* Timeline Dot */}
            <div
                className="absolute left-4 sm:left-1/2 w-3 h-3 sm:-ml-1.5 rounded-full border-2 z-10 mt-1.5"
                style={{
                    borderColor: 'var(--color-accent)',
                    backgroundColor: 'var(--color-accent)',
                }}
            />

            {/* Date Side - Hidden on mobile, handled by Content Side */}
            <div className={`flex-1 hidden sm:block ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                <div className={`flex flex-col gap-1 ${isEven ? 'items-end' : 'items-start'}`}>
                    <span className="text-xl font-bold" style={{ color: 'var(--color-accent)' }}>{exp.duration}</span>
                </div>
            </div>

            {/* Content Side */}
            <div className={`flex-1 ${!isEven ? 'sm:text-right' : ''}`}>
                <div className={`flex flex-col gap-2 ${!isEven ? 'sm:items-end' : ''}`}>
                    {/* Mobile Date */}
                    <span className="sm:hidden text-sm font-bold mb-1" style={{ color: 'var(--color-accent)' }}>{exp.duration}</span>

                    <h3 className="text-xl font-bold" style={{ color: 'var(--color-foreground)' }}>{exp.position}</h3>

                    <div className={`flex items-center gap-2 text-sm font-medium mb-2 ${!isEven ? 'sm:flex-row-reverse' : ''}`} style={{ color: 'var(--color-subheading)' }}>
                        <Building2 size={16} />
                        <span>{exp.company}</span>
                    </div>

                    <p className="text-base leading-relaxed text-justify" style={{ color: 'var(--color-bodyText)' }}>
                        {exp.description}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About
