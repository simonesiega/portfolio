import {appConfig} from "@/lib/config/app-config";
import {getProjectCaseStudyHref, projectsText} from "@/lib/config/text/projects";

const staticAppRoutes = [
  appConfig.navigation.homeHref,
  ...appConfig.navigation.headerLinks.map((link) => link.href),
] as const;
const projectCaseStudyRoutes = projectsText.projects.map((project) =>
  getProjectCaseStudyHref(project.slug)
);

export const appRoutes = [...staticAppRoutes, ...projectCaseStudyRoutes];

export const contentPageSeo = {
  "/projects": {
    title: projectsText.seo.projectsPageTitle,
    description:
      "Simone Siega’s software projects, including open-source tools, backend systems, and client websites.",
  },
  "/work": {
    title: "Work",
    description:
      "Simone Siega’s professional experience in software development, client projects, and internships.",
  },
} as const;

export type ContentPageRoute =
  keyof typeof contentPageSeo | ReturnType<typeof getProjectCaseStudyHref>;
