interface PersonalInfo {
    name: string;
    title: string;
    about: string;
    skills: string[];
    experience: {
        company: string;
        position: string;
        duration: string;
        description: string;
    }[];
    achievements: {
        title: string;
        description: string;
        impact: string;
        icon: string;
    }[];
    projects: {
        name: string;
        description: string;
        technologies: string[];
        url?: string;
    }[];
    contact: {
        type: string;
        link: string;
        icon: string;
        name: string;
    }[];
    resume: string;
}

export const personalInfo: PersonalInfo = {
    name: "Nitish Kumar",
    title: "Full Stack Developer specializing in React, Next.js & Node.js",
    about: "Full-stack developer creating fast, polished, and scalable web applications with React, Next.js, TypeScript, and Node.js. This is a showcase site with sample data only: every name, company, and link here is a placeholder.",
    skills: [
        "React.js",
        "Next.js",
        "AngularJS",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Bootstrap",
        "SCSS",
        "jQuery",
        "MongoDB",
        "MySQL",
        "Strapi",
        "Django",
        "Django REST Framework",
        "PHP",
        "Python",
        "C",
        "C++",
        "AWS",
        "GCP",
        "Git",
        "GitHub",
        "Figma",
        "Jest"
    ],
    experience: [
        {
            company: "Acme Corp",
            position: "UI Developer",
            duration: "Jan 2023 - Present",
            description: "Built foundational project structure and reusable modules to boost scalability. Optimized JavaScript performance and SEO by improving Core Web Vitals. Supported backend development through API creation and integrations."
        },
        {
            company: "Example Labs",
            position: "Software Engineer Intern",
            duration: "Jun 2022 - Dec 2022",
            description: "Gained hands-on full-stack development with React, Node.js, Express, and MongoDB. Learned Agile development processes including sprint planning, version control with Git, and code reviews."
        }
    ],
    achievements: [
        {
            title: "Performance Optimization",
            description: "Reduced page load time by 40% across company platforms through code optimization, lazy loading, and efficient asset management.",
            impact: "40% faster load times",
            icon: "zap"
        },
        {
            title: "Reusable Component Library",
            description: "Engineered a scalable component library with reusable UI modules, reducing development time and ensuring consistent design across platforms.",
            impact: "60% faster development",
            icon: "package"
        },
        {
            title: "Headless CMS Integration",
            description: "Implemented dynamic page generation using a headless CMS with Next.js, enabling content teams to publish pages without developer intervention.",
            impact: "100% content autonomy",
            icon: "trending-up"
        },
        {
            title: "SEO & Organic Growth",
            description: "Implemented structured data, meta optimization, and semantic HTML resulting in a 25% increase in organic traffic.",
            impact: "25% traffic increase",
            icon: "trending-up"
        },
        {
            title: "Responsive Design Excellence",
            description: "Built mobile-first responsive interfaces that work from 320px to 4K displays with optimized touch interactions.",
            impact: "Works on all devices",
            icon: "smartphone"
        },
        {
            title: "Production Platforms",
            description: "Contributed to 3 production platforms serving thousands of users daily.",
            impact: "3 live platforms",
            icon: "globe"
        }
    ],
    projects: [
        {
            name: "Dynamic CMS-Powered Website",
            description: "Next.js application with headless CMS integration featuring dynamic page generation, reusable component architecture, and automated content workflows.",
            technologies: ["Next.js", "Headless CMS", "TypeScript", "React", "REST API"],
            url: "https://github.com/example"
        },
        {
            name: "Sync Player",
            description: "Real-time video sync app built with Next.js and Socket.IO enabling synchronized playback across devices.",
            technologies: ["Next.js", "Socket.IO", "React", "TypeScript"],
            url: "https://github.com/example/sync-player"
        },
        {
            name: "Chat App",
            description: "Real-time chat platform using Socket.IO, Node.js, and MongoDB to enable instant multi-device communication.",
            technologies: ["Socket.IO", "Node.js", "MongoDB", "Express.js"],
            url: "https://github.com/example/chat-app"
        },
        {
            name: "MERN E-commerce Website",
            description: "Responsive e-commerce platform built with the MERN stack featuring user authentication, product management, and payment integration.",
            technologies: ["MongoDB", "Express.js", "React", "Node.js"],
            url: "https://github.com/example/mern-store"
        }
    ],
    contact: [
        { type: "email", link: "mailto:hello@example.com", icon: "✉", name: "Email" },
        { type: "github", link: "https://github.com/example", icon: "⚡", name: "github" },
        { type: "linkedin", link: "https://www.linkedin.com/in/example", icon: "💼", name: "linkedin" },
        { type: "instagram", link: "https://instagram.com/example", icon: "📷", name: "instagram" }
    ],
    resume: process.env.NEXT_PUBLIC_RESUME_URL ?? "#"
};
