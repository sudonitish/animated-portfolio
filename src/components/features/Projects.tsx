'use client';

import { personalInfo } from '@/data/profile/personal-info';
import GlassCard from '../tools/GlassCard';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
    return (
        <section
            id="projects"
            className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative"
            style={{ zIndex: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <GlassCard className="p-8 sm:p-12">
                    <div
                        className="mb-12 text-center"
                    >
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--color-foreground)' }}>Featured Projects</h2>
                        <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--color-foreground)' }}>
                            A collection of projects showcasing my expertise in building modern, scalable applications.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {personalInfo.projects.map((project, index) => (
                            <a
                                key={project.name}
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block transition-all hover:translate-x-1"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xl font-bold group-hover:opacity-80 transition-opacity" style={{ color: 'var(--color-accent)' }}>
                                        {project.name}
                                    </h3>
                                    <div className="transition-transform group-hover:translate-x-1 group-hover:rotate-12">
                                        <ExternalLink className="text-theme-bodyText group-hover:text-theme-accent transition-colors" size={16} />
                                    </div>
                                </div>
                                <p className="text-base mb-3 text-justify leading-relaxed" style={{ color: 'var(--color-foreground)' }}>{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs px-3 py-1.5 rounded-lg font-medium"
                                            style={{
                                                backgroundColor: 'rgba(5, 150, 105, 0.08)',
                                                border: '1px solid rgba(5, 150, 105, 0.15)',
                                                color: 'var(--color-foreground)'
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </a>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </section>
    )
}

export default Projects
