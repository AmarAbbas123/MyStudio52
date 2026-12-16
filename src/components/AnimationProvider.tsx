"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function isElementInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const h = window.innerHeight || document.documentElement.clientHeight;
  const topVisible = rect.top + 0.02 * rect.height <= h;
  const bottomVisible = rect.bottom >= 0;
  return topVisible && bottomVisible;
}

export default function AnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    root.classList.add("anim-ready");

    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(".js-animate")
    );
    if (!elements.length) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((el) => el.classList.add("in-view"));
      return;
    }

    let observer: IntersectionObserver | null = null;

    const animateElements = () => {
      root.querySelectorAll<HTMLElement>(".js-animate:not(.in-view)").forEach((el) => {
        if (isElementInViewport(el)) {
          el.classList.add("in-view");
          observer?.unobserve(el);
        }
      });
    };

    const setupReveal = () => {
      if (typeof IntersectionObserver !== "undefined") {
        observer?.disconnect();
        observer = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                obs.unobserve(entry.target);
              }
            });
          },
          {
            rootMargin: "0px 0px -2% 0px",
            threshold: 0,
          }
        );

        root
          .querySelectorAll<HTMLElement>(".js-animate:not(.in-view)")
          .forEach((el) => observer?.observe(el));
      } else {
        elements.forEach((el) => el.classList.add("in-view"));
      }
    };

    // Reset .in-view on route transition, then reveal visible & observe rest
    elements.forEach((el) => el.classList.remove("in-view"));

    let lastScrollRun = 0;
    const onScroll = () => {
      const now = Date.now();
      if (now - lastScrollRun >= 100) {
        lastScrollRun = now;
        animateElements();
      }
    };

    const reveal = () => {
      animateElements();
      setupReveal();
    };

    const rafId = requestAnimationFrame(reveal);
    const t1 = setTimeout(reveal, 120);
    const t2 = setTimeout(reveal, 350);
    const t3 = setTimeout(reveal, 700);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div ref={rootRef} className="user-website">
      {children}
    </div>
  );
}
