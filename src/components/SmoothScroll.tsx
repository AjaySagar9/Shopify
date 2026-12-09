'use client';

import { type ReactNode, useEffect, useRef } from 'react';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let destroySmoother: (() => void) | undefined;

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }, { ScrollSmoother }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('gsap/ScrollSmoother'),
      ]);

      if (cancelled || !wrapperRef.current || !contentRef.current) return;

      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current,
        content: contentRef.current,
        smooth: 0.8,
        smoothTouch: 0,
        effects: false,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });

      ScrollTrigger.refresh();
      destroySmoother = () => smoother.kill();
    };

    void setup().catch((error: unknown) => {
      if (!cancelled) console.error('Could not initialize GSAP ScrollSmoother.', error);
    });

    return () => {
      cancelled = true;
      destroySmoother?.();
    };
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef}>
        {children}
      </div>
    </div>
  );
}
