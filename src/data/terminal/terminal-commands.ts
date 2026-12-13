import { personalInfo } from '../profile/personal-info';
import { THEMES, THEME_CATEGORIES } from '../config/themes';

export interface CommandOutput {
    content: string;
    error?: boolean;
}

export function handleTerminalCommand(command: string): CommandOutput {
    const cmd = command.trim();
    const args = cmd.split(' ');
    const baseCmd = args[0].toLowerCase();

    switch (baseCmd) {
        case 'help':
            return {
                content: `\x1b[36mAvailable Commands:\x1b[0m

\x1b[32mhelp\x1b[0m         Show this help message
\x1b[32mabout\x1b[0m        Display information about me
\x1b[32mskills\x1b[0m       List my technical skills
\x1b[32machievements\x1b[0m View key achievements
\x1b[32mprojects\x1b[0m     Show my projects
\x1b[32mexperience\x1b[0m   View work experience
\x1b[32mcontact\x1b[0m      Display contact information
\x1b[32mwhoami\x1b[0m       Display current user info
\x1b[32mtheme\x1b[0m        Change terminal theme
\x1b[32mclear\x1b[0m        Clear the terminal
\x1b[32mexit\x1b[0m         Close the terminal

\x1b[33mTip: Try typing 'achievements' or 'theme arcticFrost'!\x1b[0m`
            };

        case 'about':
            return {
                content: `\x1b[35m${personalInfo.name}\x1b[0m - \x1b[36m${personalInfo.title}\x1b[0m

${personalInfo.about}

\x1b[32m✨ Passionate about creating innovative solutions\x1b[0m
\x1b[32m🚀 Always learning new technologies\x1b[0m
\x1b[32m💡 Love turning ideas into reality\x1b[0m`
            };

        case 'skills':
            return {
                content: `\x1b[33m⚡ Technical Skills:\x1b[0m

${personalInfo.skills.map((skill, index) =>
                    `\x1b[32m${(index + 1).toString().padStart(2, '0')}.\x1b[0m ${skill}`
                ).join('\n')}

\x1b[36mTotal: ${personalInfo.skills.length} technologies mastered\x1b[0m`
            };

        case 'projects':
            return {
                content: personalInfo.projects.map((project, index) => `\x1b[35m[${index + 1}] ${project.name}\x1b[0m
\x1b[37m${project.description}\x1b[0m

\x1b[33mTech Stack:\x1b[0m ${project.technologies.join(' • ')}
${project.url ? `\x1b[32m🔗 ${project.url}\x1b[0m` : ''}`).join('\n\n')
            };

        case 'experience':
            return {
                content: personalInfo.experience.map((exp) => `\x1b[35m${exp.position}\x1b[0m \x1b[36m@ ${exp.company}\x1b[0m
\x1b[33m📅 ${exp.duration}\x1b[0m

${exp.description}`).join('\n\n')
            };

        case 'achievements':
            return {
                content: `\x1b[33m🏆 Key Achievements as UI Developer:\x1b[0m

${personalInfo.achievements.map((achievement, index) =>
                    `\x1b[35m[${index + 1}] ${achievement.title}\x1b[0m
\x1b[37m${achievement.description}\x1b[0m
\x1b[32m✨ Impact: ${achievement.impact}\x1b[0m`
                ).join('\n\n')}

\x1b[36mTotal: ${personalInfo.achievements.length} major achievements\x1b[0m`
            };

        case 'contact':
            return {
                content: `\x1b[36m📧 Email:\x1b[0m      ${personalInfo.contact.find(c => c.type === 'email')?.link.replace('mailto:', '') || 'N/A'}
\x1b[36m🐙 GitHub:\x1b[0m     ${personalInfo.contact.find(c => c.type === 'github')?.link || 'N/A'}
\x1b[36m💼 LinkedIn:\x1b[0m   ${personalInfo.contact.find(c => c.type === 'linkedin')?.link || 'N/A'}
\x1b[36m📷 Instagram:\x1b[0m  ${personalInfo.contact.find(c => c.type === 'instagram')?.link || 'N/A'}

\x1b[32m💡 Feel free to reach out for collaborations!\x1b[0m`
            };

        case 'whoami':
            return {
                content: `\x1b[32mguest@portfolio:\x1b[0m\x1b[34m~\x1b[0m$ whoami
\x1b[35m${personalInfo.name}\x1b[0m

\x1b[33mRole:\x1b[0m ${personalInfo.title}
\x1b[33mStatus:\x1b[0m Available for new opportunities
\x1b[33mLocation:\x1b[0m Remote / Global
\x1b[33mPassion:\x1b[0m Building amazing web experiences`
            };

        case 'theme':
            const selectedTheme = args[1];

            if (!selectedTheme) {
                return {
                    content: `\x1b[33m🌙 Dark Themes:\x1b[0m\n${THEME_CATEGORIES.dark.join(', ')}\n\n\x1b[33m☀️  Light Themes:\x1b[0m\n${THEME_CATEGORIES.light.join(', ')}\n\n\x1b[36mUsage:\x1b[0m theme <name>\n\x1b[36mExample:\x1b[0m theme arcticFrost`
                };
            }

            if (THEMES[selectedTheme]) {
                const theme = THEMES[selectedTheme];

                // Trigger theme change through ThemeContext
                window.dispatchEvent(new CustomEvent('terminalThemeChange', {
                    detail: selectedTheme
                }));

                return {
                    content: `\x1b[32m✨ Theme changed to '${theme.name}'!\x1b[0m`
                };
            } else {
                return {
                    content: `\x1b[31mTheme '${selectedTheme}' not found.\x1b[0m\n\x1b[33mType 'theme' to see all available themes.\x1b[0m`,
                    error: true
                };
            }

        case 'clear':
            return {
                content: 'CLEAR_TERMINAL'
            };

        case 'exit':
            return {
                content: '\x1b[33mClosing terminal... Thanks for visiting!\x1b[0m'
            };

        case 'ls':
            return {
                content: `\x1b[34mabout.txt\x1b[0m     \x1b[34mskills.json\x1b[0m   \x1b[34mprojects/\x1b[0m
\x1b[34mcontact.md\x1b[0m    \x1b[34mresume.pdf\x1b[0m    \x1b[34mexperience/\x1b[0m

\x1b[36mTip: Use commands like 'about', 'skills', 'projects' to view content\x1b[0m`
            };

        case 'pwd':
            return {
                content: '/home/guest/portfolio'
            };

        default:
            const suggestions = ['help', 'about', 'skills', 'achievements', 'projects', 'contact'];
            const suggestion = suggestions.find(s => s.startsWith(cmd.charAt(0)));

            return {
                content: `\x1b[31mCommand not found: ${command}\x1b[0m\n${suggestion ? `\x1b[33mDid you mean '${suggestion}'?\x1b[0m\n` : ''}Type \x1b[32m'help'\x1b[0m for available commands.`,
                error: true
            };
    }
}
