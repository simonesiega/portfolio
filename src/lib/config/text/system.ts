const links = [
  {label: "Home", href: "/"},
  {label: "Projects", href: "/projects"},
  {label: "Work", href: "/work"},
] as const;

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
      links,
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
      retryLabel: "Try again",
      links,
    },
  },
} as const;
