export const systemText = {
  notFoundPage: {
    hero: {
      sectionId: "not-found-heading",
      eyebrow: "404",
      title: "Page not found",
      subtitle: "The page you’re looking for may have moved or no longer exists.",
    },
    body: {
      navigationAriaLabel: "Page not found navigation",
      actions: {
        backHomeLabel: "Home",
        backHomeHref: "/",
        openProjectsLabel: "Projects",
        openProjectsHref: "/projects",
        openWorkLabel: "Work",
        openWorkHref: "/work",
      },
    },
  },
  errorPage: {
    hero: {
      sectionId: "error-heading",
      eyebrow: "Error",
      title: "Something went wrong",
      subtitle: "Please try again in a moment.",
    },
    body: {
      navigationAriaLabel: "Error recovery",
      actions: {
        retryLabel: "Try again",
        backHomeLabel: "Home",
        backHomeHref: "/",
        openProjectsLabel: "Projects",
        openProjectsHref: "/projects",
        openWorkLabel: "Work",
        openWorkHref: "/work",
      },
    },
  },
} as const;
