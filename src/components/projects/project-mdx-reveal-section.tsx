import type {ReactNode} from "react";
import {ScrollReveal} from "@/components/animation/scroll-reveal";
import {contentReveal} from "@/lib/animation/animation-timings";

type ProjectMdxRevealSectionProps = {
  children: ReactNode;
};

export function ProjectMdxRevealSection({children}: ProjectMdxRevealSectionProps) {
  return (
    <ScrollReveal {...contentReveal(0)}>
      <section>{children}</section>
    </ScrollReveal>
  );
}
