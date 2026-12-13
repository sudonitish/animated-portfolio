'use client';

import { personalInfo } from '@/data/profile/personal-info';
import GlassCard from '../tools/GlassCard';
import { Award, Zap, Package, TrendingUp, Smartphone, Globe } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
    zap: Zap,
    package: Package,
    'trending-up': TrendingUp,
    smartphone: Smartphone,
    accessibility: Award,
    globe: Globe
};

const Achievements = () => {
    return (
        <section
            id="achievements"
            className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative"
            style={{ zIndex: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <GlassCard className="p-8 sm:p-12">
                    <div
                        className="mb-12 text-center"
                    >
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" style={{ color: 'var(--color-foreground)' }}>Key Achievements</h2>
                        <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--color-foreground)' }}>
                            Measurable impact as a UI Developer at Acme Corp
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {personalInfo.achievements.map((achievement, index) => {
                            const IconComponent = iconMap[achievement.icon] || Award;
                            return (
                                <div
                                    key={achievement.title}
                                    className="transition-all"
                                >
                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(5, 150, 105, 0.1)' }}>
                                                <IconComponent size={24} style={{ color: 'var(--color-accent)' }} />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--color-foreground)' }}>
                                                {achievement.title}
                                            </h3>
                                            <p className="text-sm mb-2 leading-relaxed" style={{ color: 'var(--color-bodyText)' }}>
                                                {achievement.description}
                                            </p>
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg"
                                                style={{ backgroundColor: 'rgba(5, 150, 105, 0.08)', border: '1px solid rgba(5, 150, 105, 0.15)' }}>
                                                <span className="text-xs font-bold" style={{ color: 'var(--color-accent)' }}>
                                                    {achievement.impact}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </GlassCard>
            </div>
        </section>
    )
}

export default Achievements
