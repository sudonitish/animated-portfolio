'use client';


import { personalInfo } from '@/data/profile/personal-info';
import GlassCard from '../tools/GlassCard';
import { Code, Server, Database, Wrench } from 'lucide-react';

const Skills = () => {

    const frontendSkills = personalInfo.skills.filter(skill =>
        ['React.js', 'Next.js', 'AngularJS', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'SCSS', 'jQuery'].includes(skill)
    );
    const backendSkills = personalInfo.skills.filter(skill =>
        ['Node.js', 'Express.js', 'Django', 'Django REST Framework', 'Strapi', 'PHP', 'Python'].includes(skill)
    );
    const databaseSkills = personalInfo.skills.filter(skill =>
        ['MongoDB', 'MySQL'].includes(skill)
    );
    const toolsSkills = personalInfo.skills.filter(skill =>
        ['Git', 'GitHub', 'AWS', 'GCP', 'Figma', 'Jest'].includes(skill)
    );

    const categories = {
        'Frontend': { skills: frontendSkills, color: 'emerald', icon: Code },
        'Backend': { skills: backendSkills, color: 'blue', icon: Server },
        'Database': { skills: databaseSkills, color: 'purple', icon: Database },
        'Tools & Cloud': { skills: toolsSkills, color: 'orange', icon: Wrench }
    };



    return (
        <section
            id="skills"
            className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative"
            style={{ zIndex: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <GlassCard className="p-8 sm:p-12">
                    <div
                        className="mb-12 text-center"
                    >
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--color-foreground)' }}>Skills & Technologies</h2>
                        <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--color-foreground)' }}>
                            A diverse toolkit spanning frontend, backend, and cloud infrastructure.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {Object.entries(categories).map(([category, { skills, icon: IconComponent }], categoryIndex) => (
                            <div
                                key={category}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <IconComponent style={{ color: 'var(--color-accent)' }} size={20} />
                                    <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                                        {category}
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {skills.map((skill, skillIndex) => (
                                        <div
                                            key={skill}
                                            className="transition-transform hover:scale-105 hover:-translate-y-0.5"
                                        >
                                            <GlassCard className="px-4 py-2 text-sm cursor-default" style={{ color: 'var(--color-foreground)' }}>
                                                {skill}
                                            </GlassCard>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </section>
    )
}

export default Skills
