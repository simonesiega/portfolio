import {appConfig} from "@/lib/config/app-config";
import {getProjectCaseStudyHref, projectsText} from "./projects";
import {workText} from "./work";

type HomeIntroEducationItem = {
  school: string;
  href: string;
  description: string;
};

type HomeIntroProjectItem = {
  title: string;
  href: string;
  description: string;
};

type HomeIntroWorkItem = {
  title: string;
  description: string;
  dateRange: string;
  imageSrc: string;
};

export type HomeIntroAboutImage = {
  label: string;
  src: string;
  alt: string;
};

const homeIntroSocialLinks = [
  {
    icon: "resume",
    label: "Download résumé",
    href: "/simone-siega-resume.pdf",
    download: "Simone-Siega-Resume.pdf",
  },
  {icon: "github", label: appConfig.social.labels.github, href: appConfig.social.githubUrl},
  {
    icon: "linkedin",
    label: appConfig.social.labels.linkedin,
    href: appConfig.social.linkedinUrl,
  },
  {icon: "email", label: "Send email", href: `mailto:${appConfig.contact.email}`},
] as const;

export type HomeIntroSocialIconKey = (typeof homeIntroSocialLinks)[number]["icon"];

const homeIntroProjectItems = projectsText.projects
  .filter((project) => project.showOnLandingPage)
  .map((project) => ({
    title: project.title,
    href: getProjectCaseStudyHref(project.slug),
    description: project.landingPageDescription,
  })) satisfies readonly HomeIntroProjectItem[];

const homeIntroWorkItems = workText.experiences
  .filter((experience) => experience.showOnLandingPage)
  .map((experience) => ({
    title: experience.company,
    description: experience.landingPageDescription,
    dateRange: experience.dateRange,
    imageSrc: experience.logoSrc,
  })) satisfies readonly HomeIntroWorkItem[];

export const homeText = {
  intro: {
    profileImage: {
      src: "/landing/profile.webp",
      alt: "Portrait of Simone Siega",
    },
    name: appConfig.owner.name,

    bioLines: [
      "Computer Engineering student and software developer based in Venice, Italy.",
      "Particularly interested in developer tools, backend systems, and how things work under the hood.",
    ],

    socialLinks: homeIntroSocialLinks,

    education: {
      label: "EDUCATION",
      items: [
        {
          school: "University of Padua",
          href: "https://www.unipd.it/",
          description: "B.Sc. in Computer Engineering, first year",
        },
        {
          school: "I.T.I.S. C. Zuccante",
          href: "https://www.itiszuccante.edu.it/",
          description: "Diploma in Computer Science, 100/100 with honors",
        },
      ] as const satisfies readonly HomeIntroEducationItem[],
    },
    projects: {
      linkLabel: "PROJECTS →",
      seeAllHref: "/projects",
      items: homeIntroProjectItems,
    },
    works: {
      linkLabel: "WORK →",
      seeAllHref: "/work",
      items: homeIntroWorkItems,
    },
    about: {
      label: "ABOUT ME",
      description:
        "Away from the keyboard, I enjoy lifting weights, hiking in the mountains, and occasionally spending far too much time on a math problem.",
      images: [
        {
          label: "Mountains",
          src: "/landing/about/snow.webp",
          alt: "Mountain trails in the Dolomites",
        },
        {
          label: "Gym",
          src: "/landing/about/gym.webp",
          alt: "Minimal gym training illustration",
        },
        {
          label: "CS & Math",
          src: "/landing/about/cs-math.webp",
          alt: "Minimal computer science and mathematics illustration",
        },
      ] as const satisfies readonly HomeIntroAboutImage[],
    },
  },
} as const;
