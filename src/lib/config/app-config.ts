const role = "Software Developer";

export const appConfig = {
  metadata: {
    language: "en",
    locale: "en_US",
    title: {
      default: `Simone Siega | ${role}`,
      template: "%s | Simone Siega",
    },
    description:
      "Simone Siega is a Computer Engineering student and software developer based in Venice, Italy.",
    iconPath: "/icon.svg",
    socialPreview: {
      domain: "simonesiega.com",
      role,
      supportingLine: "Venice, Italy",
      description:
        "Computer Engineering student building developer tools, backend systems, and client websites.",
      highlights: ["Projects", "Work", "About"],
      footerLabel: "Portfolio",
    },
  },

  owner: {
    name: "Simone Siega",
  },

  navigation: {
    homeHref: "/",
    headerLinks: [
      {href: "/projects", label: "projects"},
      {href: "/work", label: "work"},
    ],
    ariaLabel: "Primary navigation",
    skipToContentLabel: "Skip to content",
  },

  social: {
    githubUrl: "https://github.com/simonesiega",
    linkedinUrl: "https://linkedin.com/in/simonesiega",
    xUrl: "https://x.com/simonesiega_",
    xHandle: "@simonesiega_",
    labels: {
      github: "GitHub",
      linkedin: "LinkedIn",
      x: "X / Twitter",
    },
  },

  analytics: {
    umami: {
      enabled: process.env.NEXT_PUBLIC_UMAMI_ENABLED === "true",
      scriptSrc: process.env.NEXT_PUBLIC_UMAMI_SCRIPT_SRC?.trim(),
      websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim(),
    },
  },

  contact: {
    email: "simonesiega1@gmail.com",
    availabilityLine: "Available for internships & collaborations",
  },

  theme: {
    attributeName: "data-theme",
    preferenceAttributeName: "data-theme-preference",
    storageKey: "portfolio-theme",
    prefersLightMediaQuery: "(prefers-color-scheme: light)",
    labels: {
      useSystem: "Use system color theme",
      toggleTheme: "Toggle color theme",
      controls: "Theme controls",
      currentModePrefix: "Current mode",
      statusPrefix: "Theme mode",
    },
  },
} as const;

export type HeaderLink = (typeof appConfig.navigation.headerLinks)[number];
