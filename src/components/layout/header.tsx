"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {FaGithub, FaLinkedinIn} from "react-icons/fa6";
import {
  useRef,
  useLayoutEffect,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  beginRouteNavigationScrollMode,
  isPlainLeftClick,
} from "@/components/behavior/scroll/instant-scroll-reset";
import {animationTimings} from "@/lib/animation/animation-timings";
import {montserrat} from "@/lib/fonts";
import {appConfig} from "@/lib/config/app-config";
import {InstantRouteLink} from "@/components/behavior/scroll/instant-route-link";

const {owner, navigation, social} = appConfig;
const {homeHref, headerLinks: navItems} = navigation;

function resolveActiveNavHref(path: string) {
  let active: string | null = null;
  for (const {href} of navItems) {
    if (path === href) return href;
    if (path.startsWith(`${href}/`) && (!active || href.length > active.length)) {
      active = href;
    }
  }
  return active;
}

export function Header() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
  } | null>(null);
  const [indicatorMotion, setIndicatorMotion] = useState<"none" | "spawn" | "slide">("none");
  const [brandBounceActive, setBrandBounceActive] = useState(false);

  const activeNavHref = resolveActiveNavHref(pathname);
  const previousActiveNavHrefRef = useRef<string | null>(activeNavHref);

  const measureIndicator = useCallback(() => {
    const container = containerRef.current;
    const activeEl = activeNavHref ? labelRefs.current.get(activeNavHref) : null;

    if (!container || !activeEl) {
      return null;
    }

    const containerRect = container.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();

    return {
      left: activeRect.left - containerRect.left,
      width: activeRect.width,
    };
  }, [activeNavHref]);

  useLayoutEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const previousActiveNavHref = previousActiveNavHrefRef.current;
      const nextIndicator = measureIndicator();

      if (!activeNavHref || !nextIndicator) {
        setIndicatorMotion("none");
        setIndicator(null);
        previousActiveNavHrefRef.current = activeNavHref;
        return;
      }

      if (!previousActiveNavHref) {
        setIndicatorMotion("spawn");
      } else if (previousActiveNavHref !== activeNavHref) {
        setIndicatorMotion("slide");
      } else {
        setIndicatorMotion("none");
      }

      setIndicator(nextIndicator);
      previousActiveNavHrefRef.current = activeNavHref;
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [activeNavHref, measureIndicator]);

  useEffect(() => {
    let frameId = 0;

    const handleResize = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const nextIndicator = measureIndicator();
        if (nextIndicator) {
          setIndicator((current) =>
            current?.left === nextIndicator.left && current.width === nextIndicator.width
              ? current
              : nextIndicator
          );
        }
      });
    };

    const resizeObserver = new ResizeObserver(handleResize);
    const container = containerRef.current;

    if (container) {
      resizeObserver.observe(container);
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [measureIndicator]);

  useEffect(() => {
    if (!brandBounceActive) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setBrandBounceActive(false);
    }, 460);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [brandBounceActive]);

  const handleOwnerClick = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>) => {
      if (!isPlainLeftClick(event)) {
        return;
      }

      if (pathname !== homeHref) {
        beginRouteNavigationScrollMode();
        return;
      }

      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia(animationTimings.scrollRevealDefaults.reducedMotionQuery)
          .matches
          ? "auto"
          : "smooth",
      });
      setBrandBounceActive(false);
      window.requestAnimationFrame(() => {
        setBrandBounceActive(true);
      });
    },
    [pathname]
  );

  const indicatorWidth = Math.max(indicator?.width ?? 0, 1);

  return (
    <header
      className={`${montserrat.className} flex h-[5.5rem] w-full items-center justify-between gap-4 border-b border-[var(--header-border-color)] bg-[var(--header-overlay-bg)] px-4 backdrop-blur-md transition-[background-color,border-color] duration-[var(--theme-transition-duration)] ease-[var(--theme-transition-easing)] sm:h-[4.5rem] sm:gap-12 sm:px-0`}
    >
      <Link
        href={homeHref}
        onClick={handleOwnerClick}
        className={`text-lg font-medium text-[var(--ui-fg)] no-underline transition-opacity duration-300 hover:opacity-70 sm:text-xl ${
          brandBounceActive ? "header-owner-repulse" : ""
        }`}
      >
        <span className="inline-block">{owner.name}</span>
      </Link>

      <nav aria-label={navigation.ariaLabel} className="ml-auto">
        <div className="flex items-center gap-3 min-[390px]:gap-4 sm:gap-6">
          <div
            ref={containerRef}
            className="relative flex items-center gap-3 min-[390px]:gap-4 sm:gap-6"
          >
            {navItems.map((item) => {
              const isActive = activeNavHref === item.href;
              return (
                <InstantRouteLink
                  key={item.href}
                  href={item.href}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-lg font-medium no-underline transition-colors duration-300 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ui-fg)] sm:text-xl ${
                    isActive
                      ? "text-[var(--ui-fg)]"
                      : "text-[var(--header-item-color)] hover:text-[var(--header-item-hover-color)] focus-visible:text-[var(--header-item-hover-color)]"
                  }`}
                >
                  <span
                    ref={(el: HTMLSpanElement | null) => {
                      if (el) {
                        labelRefs.current.set(item.href, el);
                        return;
                      }

                      labelRefs.current.delete(item.href);
                    }}
                  >
                    {item.label}
                  </span>
                </InstantRouteLink>
              );
            })}

            <svg
              aria-hidden={true}
              className={`pointer-events-none absolute -bottom-1 left-0 h-px overflow-visible ${
                indicatorMotion === "slide"
                  ? "transition-[transform,width,opacity] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : ""
              } origin-left will-change-transform`}
              width={indicatorWidth}
              height="1"
              viewBox={`0 0 ${indicatorWidth} 1`}
              opacity={indicator ? 1 : 0}
              transform={`translate(${indicator?.left ?? 0} 0)`}
            >
              <rect
                width="100%"
                height="1"
                className={`fill-[var(--ui-fg)] ${
                  indicatorMotion === "spawn" ? "header-nav-indicator-spawn" : ""
                }`}
              />
            </svg>
          </div>

          <div className="hidden items-center gap-4 min-[390px]:flex sm:gap-6">
            <SocialIconLink href={social.githubUrl} label={social.labels.github}>
              <FaGithub aria-hidden={true} className="h-6 w-6" />
            </SocialIconLink>

            <SocialIconLink href={social.linkedinUrl} label={social.labels.linkedin}>
              <FaLinkedinIn aria-hidden={true} className="h-6 w-6" />
            </SocialIconLink>
          </div>
        </div>
      </nav>
    </header>
  );
}

type SocialIconLinkProps = {
  href: string;
  label: string;
  children: ReactNode;
};

function SocialIconLink({href, label, children}: SocialIconLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center rounded-sm text-[var(--header-item-color)] transition duration-300 hover:scale-110 hover:text-[var(--header-item-hover-color)] focus-visible:scale-110 focus-visible:text-[var(--header-item-hover-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ui-fg)]"
    >
      {children}
    </a>
  );
}
