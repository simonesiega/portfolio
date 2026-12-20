import {ViewTransition} from "react";
import {InstantRouteLink} from "@/components/behavior/scroll/instant-route-link";
import {ScrollReveal} from "@/components/animation/scroll-reveal";
import {listingReveal} from "@/lib/animation/animation-timings";
import {appConfig} from "@/lib/config/app-config";
import {montserrat} from "@/lib/fonts";
import {
  getProjectCaseStudyHref,
  projectsText,
  type ProjectsPageProject,
} from "@/lib/config/text/projects";
import {pageColumnClassName} from "@/lib/layout-classes";
import {PROJECT_DETAIL_SHARE, PROJECT_DETAIL_TRANSITION_TYPE} from "@/lib/view-transition";

function getProjectInfoMailHref(projectTitle: string) {
  const subject = encodeURIComponent(
    `${projectsText.sections.mailSubjectPrefix} - ${projectTitle}`
  );
  return `mailto:${appConfig.contact.email}?subject=${subject}`;
}

export function ProjectsShowcaseSection() {
  const projects: readonly ProjectsPageProject[] = projectsText.projects;
  const {
    projectsAriaLabel,
    openCaseStudyLabel,
    mailAriaLabelPrefix,
    githubAriaLabelPrefix,
    githubAriaLabelSuffix,
    githubLinkLabel,
    pinnedLabel,
  } = projectsText.sections;

  return (
    <section aria-label={projectsAriaLabel} className={`${pageColumnClassName} pt-5 pb-20 sm:pt-7`}>
      <ul className="space-y-7 sm:space-y-8">
        {projects.map((project, index) => {
          return (
            <li key={project.slug}>
              <ScrollReveal {...listingReveal(index)}>
                <article className="project-showcase-item group relative pl-5 sm:pl-6">
                  <span
                    aria-hidden={true}
                    className="project-showcase-item-line absolute top-1 bottom-1 left-0 block w-px"
                  />
                  <header className="grid max-w-[34rem] grid-cols-1 items-start gap-x-5 leading-relaxed sm:grid-cols-[minmax(0,1fr)_auto]">
                    <div className="min-w-0">
                      <h2 className="min-w-0 text-[1.02rem]">
                        <InstantRouteLink
                          href={getProjectCaseStudyHref(project.slug)}
                          prefetch={true}
                          scroll={false}
                          transitionTypes={[PROJECT_DETAIL_TRANSITION_TYPE]}
                          aria-label={`${openCaseStudyLabel} ${project.title}`}
                          className="rounded-sm font-semibold text-[var(--ui-fg)] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--ui-fg)]"
                        >
                          <ViewTransition
                            name={`project-title-${project.slug}`}
                            default="none"
                            share={PROJECT_DETAIL_SHARE}
                          >
                            <span className="inline-block">{project.title}</span>
                          </ViewTransition>
                        </InstantRouteLink>
                      </h2>
                    </div>

                    <div
                      className={`${montserrat.className} flex shrink-0 items-center justify-start gap-2 text-[0.92rem] leading-relaxed font-semibold text-[var(--header-item-color)] sm:justify-end sm:text-[0.96rem]`}
                    >
                      {project.pinned ? (
                        <>
                          <span className="rounded-sm transition-colors duration-300 group-focus-within:text-[var(--ui-fg)] group-hover:text-[var(--ui-fg)]">
                            {pinnedLabel}
                          </span>

                          {project.githubUrl || project.showcaseAction ? (
                            <span aria-hidden={true} className="text-[var(--header-item-color)]/55">
                              ·
                            </span>
                          ) : null}
                        </>
                      ) : null}

                      {project.githubUrl ? (
                        <>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${githubAriaLabelPrefix} ${project.title} ${githubAriaLabelSuffix}`}
                            className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                          >
                            {githubLinkLabel}
                          </a>

                          {project.showcaseAction ? (
                            <span aria-hidden={true} className="text-[var(--header-item-color)]/55">
                              ·
                            </span>
                          ) : null}
                        </>
                      ) : null}

                      {project.showcaseAction ? (
                        <a
                          href={
                            project.showcaseAction.kind === "contact"
                              ? getProjectInfoMailHref(project.title)
                              : project.showcaseAction.href
                          }
                          target={project.showcaseAction.kind === "external" ? "_blank" : undefined}
                          rel={
                            project.showcaseAction.kind === "external"
                              ? "noopener noreferrer"
                              : undefined
                          }
                          aria-label={
                            project.showcaseAction.kind === "contact"
                              ? `${project.showcaseAction.label}: ${mailAriaLabelPrefix} ${project.title}`
                              : `${project.showcaseAction.label}: ${project.title}`
                          }
                          className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                        >
                          {project.showcaseAction.label}
                        </a>
                      ) : null}
                    </div>
                  </header>

                  <p className="mt-2 max-w-[31rem] text-[0.9rem] leading-relaxed text-[var(--header-item-color)] sm:text-[0.94rem]">
                    <ViewTransition
                      name={`project-description-${project.slug}`}
                      default="none"
                      share={PROJECT_DETAIL_SHARE}
                    >
                      <span className="inline-block">{project.keyPhrase}</span>
                    </ViewTransition>
                  </p>
                </article>
              </ScrollReveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
