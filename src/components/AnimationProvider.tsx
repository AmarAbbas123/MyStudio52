"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function isElementInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const h = window.innerHeight || document.documentElement.clientHeight;
  const nearBottomOfPage =
    window.scrollY + h >= document.documentElement.scrollHeight - 24;
  if (nearBottomOfPage && rect.top <= h) {
    return true;
  }
  const visibleThreshold = Math.min(80, Math.max(24, rect.height * 0.08));
  const topVisible = rect.top + visibleThreshold <= h;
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

    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(".js-animate")
    );
    if (!elements.length) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      root.classList.add("anim-ready");
      elements.forEach((el) => el.classList.add("in-view"));
      return;
    }

    // Reset .in-view and flush initial hidden styles so Hero and visible blocks transition smoothly
    elements.forEach((el) => el.classList.remove("in-view"));
    root.classList.add("anim-ready");
    void root.offsetHeight;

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
            rootMargin: "0px 0px -8% 0px",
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

    let lastScrollRun = 0;
    const onScroll = () => {
      const now = Date.now();
      if (now - lastScrollRun >= 60) {
        lastScrollRun = now;
        animateElements();
      }
    };

    const reveal = () => {
      animateElements();
      setupReveal();
    };

    let rafId2 = 0;
    const rafId1 = requestAnimationFrame(() => {
      rafId2 = requestAnimationFrame(reveal);
    });
    const t1 = setTimeout(reveal, 120);
    const t2 = setTimeout(reveal, 350);
    const t3 = setTimeout(reveal, 700);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId1);
      cancelAnimationFrame(rafId2);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div ref={rootRef} className="user-website">
      {children}
    </div>
  );
}
