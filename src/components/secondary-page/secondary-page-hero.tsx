import type {ReactNode} from "react";
import {ScrollReveal} from "@/components/animation/scroll-reveal";
import {animationTimings} from "@/lib/animation/animation-timings";
import {montserrat} from "@/lib/fonts";

export type SecondaryPageHeroProps = {
  sectionId: string;
  metaLabel?: string;
  title: ReactNode;
  titleClassName?: string;
  subtitle: ReactNode;
  subtitleClassName?: string;
  className?: string;
  animate?: boolean;
};

export function SecondaryPageHero({
  sectionId,
  metaLabel,
  title,
  titleClassName,
  subtitle,
  subtitleClassName,
  className,
  animate = true,
}: SecondaryPageHeroProps) {
  const {secondaryPageHero} = animationTimings;

  const titleContent = (
    <h1
      id={sectionId}
      className={`${montserrat.className} text-xl font-extrabold tracking-tight sm:text-3xl ${titleClassName ?? ""}`}
    >
      {title}
    </h1>
  );

  const subtitleContent = (
    <p
      className={`${montserrat.className} max-w-3xl text-xs font-medium tracking-tight text-[var(--header-item-color)]/80 sm:text-sm ${subtitleClassName ?? ""}`}
    >
      {subtitle}
    </p>
  );

  return (
    <section
      aria-labelledby={sectionId}
      className={`max-w-3xl space-y-0 pt-5 pb-4 sm:pt-7 sm:pb-5 ${className ?? ""}`}
    >
      {metaLabel ? (
        <ScrollReveal variant="fade-down" {...secondaryPageHero.metaLabel}>
          <p
            className={`${montserrat.className} text-xs font-semibold tracking-[0.18em] text-[var(--header-item-color)] normal-case opacity-80`}
          >
            {metaLabel}
          </p>
        </ScrollReveal>
      ) : null}

      {animate ? (
        <ScrollReveal {...secondaryPageHero.title}>{titleContent}</ScrollReveal>
      ) : (
        titleContent
      )}

      {animate ? (
        <ScrollReveal {...secondaryPageHero.subtitle} className="pt-1 sm:pt-1.5">
          {subtitleContent}
        </ScrollReveal>
      ) : (
        <div className="pt-1 sm:pt-1.5">{subtitleContent}</div>
      )}
    </section>
  );
}
