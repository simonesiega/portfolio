import type {ReactNode} from "react";
import {RouteReveal} from "@/components/animation/route-reveal";
import {SecondaryFooter} from "@/components/secondary-page/secondary-footer";
import {
  SecondaryPageHero,
  type SecondaryPageHeroProps,
} from "@/components/secondary-page/secondary-page-hero";
import {animationTimings} from "@/lib/animation/animation-timings";
import {pageContentClassName, pageFrameClassName} from "@/lib/layout-classes";

type SecondaryPageLayoutProps = {
  hero: SecondaryPageHeroProps;
  footerLegalDisclaimerLine?: string;
  children: ReactNode;
};

export function SecondaryPageLayout({
  hero,
  footerLegalDisclaimerLine,
  children,
}: SecondaryPageLayoutProps) {
  const {routeReveal} = animationTimings;

  return (
    <div className="overflow-x-clip">
      <div className={pageFrameClassName}>
        <div className={pageContentClassName}>
          <SecondaryPageHero {...hero} />
          {children}
        </div>

        <RouteReveal variant="fade-in" {...routeReveal} className="mt-auto">
          <SecondaryFooter legalDisclaimerLine={footerLegalDisclaimerLine} />
        </RouteReveal>
      </div>
    </div>
  );
}
