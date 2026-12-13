export interface Theme {
    name: string;
    backgroundId: number;
    colors: {
        background: string;
        foreground: string;
        heading: string;
        subheading: string;
        bodyText: string;
        accent: string;
        accentLight: string;
        accentDark: string;
        cardBg: string;
        cardBorder: string;
        glass: string;
        glassBorder: string;
        glassHover: string;
        scrollbarTrack: string;
        scrollbarThumb: string;
        selection: string;
        focusRing: string;
    };
}

export const THEMES: Record<string, Theme> = {
    // DARK THEMES
    particles: {
        name: "Particles",
        backgroundId: 0,
        colors: {
            background: "#020617",
            foreground: "#f1f5f9",
            heading: "#ffffff",
            subheading: "#e2e8f0",
            bodyText: "#cbd5e1",
            accent: "#10b981",
            accentLight: "#34d399",
            accentDark: "#059669",
            cardBg: "rgba(30, 41, 59, 0.5)",
            cardBorder: "rgba(255, 255, 255, 0.1)",
            glass: "rgba(255, 255, 255, 0.05)",
            glassBorder: "rgba(255, 255, 255, 0.1)",
            glassHover: "rgba(255, 255, 255, 0.08)",
            scrollbarTrack: "rgba(0, 0, 0, 0.1)",
            scrollbarThumb: "rgba(255, 255, 255, 0.1)",
            selection: "rgba(16, 185, 129, 0.3)",
            focusRing: "#10b981",
        },
    },

    matrix: {
        name: "Matrix",
        backgroundId: 1,
        colors: {
            background: "#020617",
            foreground: "#f1f5f9",
            heading: "#f1f5f9",
            subheading: "#e2e8f0",
            bodyText: "#cbd5e1",
            accent: "#10b981",
            accentLight: "#34d399",
            accentDark: "#059669",
            cardBg: "rgba(30, 41, 59, 0.5)",
            cardBorder: "rgba(16, 185, 129, 0.2)",
            glass: "rgba(16, 185, 129, 0.05)",
            glassBorder: "rgba(16, 185, 129, 0.15)",
            glassHover: "rgba(16, 185, 129, 0.1)",
            scrollbarTrack: "rgba(16, 185, 129, 0.1)",
            scrollbarThumb: "rgba(16, 185, 129, 0.3)",
            selection: "rgba(16, 185, 129, 0.4)",
            focusRing: "#10b981",
        },
    },

    obsidian: {
        name: "Obsidian",
        backgroundId: 2,
        colors: {
            background: "#0a0a0a",
            foreground: "#f1f5f9",
            heading: "#e9d5ff",
            subheading: "#d8b4fe",
            bodyText: "#c4b5fd",
            accent: "#a855f7",
            accentLight: "#d8b4fe",
            accentDark: "#7e22ce",
            cardBg: "rgba(88, 28, 135, 0.2)",
            cardBorder: "rgba(168, 85, 247, 0.2)",
            glass: "rgba(168, 85, 247, 0.05)",
            glassBorder: "rgba(168, 85, 247, 0.15)",
            glassHover: "rgba(168, 85, 247, 0.1)",
            scrollbarTrack: "rgba(168, 85, 247, 0.1)",
            scrollbarThumb: "rgba(168, 85, 247, 0.3)",
            selection: "rgba(168, 85, 247, 0.3)",
            focusRing: "#a855f7",
        },
    },

    waves: {
        name: "Waves",
        backgroundId: 3,
        colors: {
            background: "#020617",
            foreground: "#f1f5f9",
            heading: "#fed7aa",
            subheading: "#fbcf9d",
            bodyText: "#f8a582",
            accent: "#f97316",
            accentLight: "#fed7aa",
            accentDark: "#c2410c",
            cardBg: "rgba(124, 45, 18, 0.2)",
            cardBorder: "rgba(249, 115, 22, 0.2)",
            glass: "rgba(249, 115, 22, 0.05)",
            glassBorder: "rgba(249, 115, 22, 0.15)",
            glassHover: "rgba(249, 115, 22, 0.1)",
            scrollbarTrack: "rgba(249, 115, 22, 0.1)",
            scrollbarThumb: "rgba(249, 115, 22, 0.3)",
            selection: "rgba(249, 115, 22, 0.3)",
            focusRing: "#f97316",
        },
    },

    neonDream: {
        name: "Neon Dream",
        backgroundId: 4,
        colors: {
            background: "#0a0014",
            foreground: "#f0f0ff",
            heading: "#f0f0ff",
            subheading: "#e8e8ff",
            bodyText: "#d0d0ff",
            accent: "#ff00ff",
            accentLight: "#ff00ff",
            accentDark: "#cc00cc",
            cardBg: "rgba(255, 0, 255, 0.1)",
            cardBorder: "rgba(255, 0, 255, 0.3)",
            glass: "rgba(255, 0, 255, 0.05)",
            glassBorder: "rgba(255, 0, 255, 0.2)",
            glassHover: "rgba(255, 0, 255, 0.15)",
            scrollbarTrack: "rgba(255, 0, 255, 0.1)",
            scrollbarThumb: "rgba(255, 0, 255, 0.5)",
            selection: "rgba(255, 0, 255, 0.3)",
            focusRing: "#ff00ff",
        },
    },

    sunsetGlow: {
        name: "Sunset Glow",
        backgroundId: 6,
        colors: {
            background: "#0f0605",
            foreground: "#fecaca",
            heading: "#fca5a5",
            subheading: "#f87171",
            bodyText: "#fb7185",
            accent: "#f43f5e",
            accentLight: "#ff6b9d",
            accentDark: "#be123c",
            cardBg: "rgba(244, 63, 94, 0.1)",
            cardBorder: "rgba(244, 63, 94, 0.25)",
            glass: "rgba(244, 63, 94, 0.05)",
            glassBorder: "rgba(244, 63, 94, 0.15)",
            glassHover: "rgba(244, 63, 94, 0.1)",
            scrollbarTrack: "rgba(244, 63, 94, 0.08)",
            scrollbarThumb: "rgba(244, 63, 94, 0.4)",
            selection: "rgba(244, 63, 94, 0.25)",
            focusRing: "#f43f5e",
        },
    },

    // LIGHT THEMES
    arcticFrost: {
        name: "Arctic Frost",
        backgroundId: 7,
        colors: {
            background: "#ffffff",
            foreground: "#0c2340",
            heading: "#0c2340",
            subheading: "#1e3a5f",
            bodyText: "#2c5282",
            accent: "#0891b2",
            accentLight: "#06b6d4",
            accentDark: "#0e7490",
            cardBg: "rgba(255, 255, 255, 0.9)",
            cardBorder: "rgba(8, 145, 178, 0.2)",
            glass: "rgba(255, 255, 255, 0.8)",
            glassBorder: "rgba(8, 145, 178, 0.15)",
            glassHover: "rgba(8, 145, 178, 0.08)",
            scrollbarTrack: "rgba(0, 0, 0, 0.05)",
            scrollbarThumb: "rgba(8, 145, 178, 0.5)",
            selection: "rgba(8, 145, 178, 0.25)",
            focusRing: "#0891b2",
        },
    },

    orbs: {
        name: "Orbs",
        backgroundId: 5,
        colors: {
            background: "#fafafa",
            foreground: "#0f172a",
            heading: "#000000",
            subheading: "#1e293b",
            bodyText: "#334155",
            accent: "#2563eb",
            accentLight: "#60a5fa",
            accentDark: "#1e40af",
            cardBg: "rgba(255, 255, 255, 0.9)",
            cardBorder: "rgba(37, 99, 235, 0.2)",
            glass: "rgba(255, 255, 255, 0.8)",
            glassBorder: "rgba(37, 99, 235, 0.15)",
            glassHover: "rgba(37, 99, 235, 0.08)",
            scrollbarTrack: "rgba(0, 0, 0, 0.05)",
            scrollbarThumb: "rgba(37, 99, 235, 0.5)",
            selection: "rgba(37, 99, 235, 0.25)",
            focusRing: "#2563eb",
        },
    },

    grid: {
        name: "Grid",
        backgroundId: 8,
        colors: {
            background: "#fafafa",
            foreground: "#0f172a",
            heading: "#000000",
            subheading: "#1e293b",
            bodyText: "#334155",
            accent: "#059669",
            accentLight: "#34d399",
            accentDark: "#047857",
            cardBg: "rgba(255, 255, 255, 0.9)",
            cardBorder: "rgba(5, 150, 105, 0.2)",
            glass: "rgba(255, 255, 255, 0.8)",
            glassBorder: "rgba(5, 150, 105, 0.15)",
            glassHover: "rgba(5, 150, 105, 0.08)",
            scrollbarTrack: "rgba(0, 0, 0, 0.05)",
            scrollbarThumb: "rgba(5, 150, 105, 0.5)",
            selection: "rgba(5, 150, 105, 0.25)",
            focusRing: "#059669",
        },
    },

    minimalist: {
        name: "Minimalist",
        backgroundId: 9,
        colors: {
            background: "#ffffff",
            foreground: "#0d0d0d",
            heading: "#000000",
            subheading: "#2d2d2d",
            bodyText: "#666666",
            accent: "#3b82f6",
            accentLight: "#60a5fa",
            accentDark: "#1e40af",
            cardBg: "rgba(248, 249, 250, 0.95)",
            cardBorder: "rgba(37, 99, 235, 0.15)",
            glass: "rgba(255, 255, 255, 0.9)",
            glassBorder: "rgba(37, 99, 235, 0.12)",
            glassHover: "rgba(37, 99, 235, 0.06)",
            scrollbarTrack: "rgba(0, 0, 0, 0.03)",
            scrollbarThumb: "rgba(37, 99, 235, 0.4)",
            selection: "rgba(37, 99, 235, 0.2)",
            focusRing: "#2563eb",
        },
    },

    warm: {
        name: "Warm",
        backgroundId: 10,
        colors: {
            background: "#fffbf0",
            foreground: "#3d2817",
            heading: "#1f1310",
            subheading: "#4a3425",
            bodyText: "#5f4438",
            accent: "#b45309",
            accentLight: "#d97706",
            accentDark: "#92400e",
            cardBg: "rgba(255, 250, 245, 0.95)",
            cardBorder: "rgba(180, 83, 9, 0.2)",
            glass: "rgba(255, 250, 245, 0.9)",
            glassBorder: "rgba(180, 83, 9, 0.15)",
            glassHover: "rgba(180, 83, 9, 0.08)",
            scrollbarTrack: "rgba(0, 0, 0, 0.03)",
            scrollbarThumb: "rgba(180, 83, 9, 0.5)",
            selection: "rgba(180, 83, 9, 0.22)",
            focusRing: "#b45309",
        },
    },

    cool: {
        name: "Cool",
        backgroundId: 11,
        colors: {
            background: "#f0f9ff",
            foreground: "#082f49",
            heading: "#082f49",
            subheading: "#164e63",
            bodyText: "#1e5a7a",
            accent: "#0c4a6e",
            accentLight: "#0369a1",
            accentDark: "#082f49",
            cardBg: "rgba(240, 249, 255, 0.95)",
            cardBorder: "rgba(12, 74, 110, 0.2)",
            glass: "rgba(245, 252, 255, 0.9)",
            glassBorder: "rgba(12, 74, 110, 0.15)",
            glassHover: "rgba(12, 74, 110, 0.08)",
            scrollbarTrack: "rgba(0, 0, 0, 0.03)",
            scrollbarThumb: "rgba(12, 74, 110, 0.5)",
            selection: "rgba(12, 74, 110, 0.22)",
            focusRing: "#0c4a6e",
        },
    },
};

export const THEME_NAMES = Object.keys(THEMES);

export const DEFAULT_THEME = "particles";

export const THEME_CATEGORIES = {
    dark: ['particles', 'matrix', 'obsidian', 'waves', 'neonDream', 'sunsetGlow'],
    light: ['arcticFrost', 'orbs', 'grid', 'minimalist', 'warm', 'cool']
};
