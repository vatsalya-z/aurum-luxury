'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GsapScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // 1. Luxury clip-path image reveal with subtle optical settle
      gsap.utils.toArray<HTMLElement>('[data-gsap="reveal-image"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(7% 0% 0% 0%)', scale: 1.05, opacity: 0.88 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: 'power3.out',
            clearProps: 'transform,clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              once: true,
            },
          }
        );
      });

      // 2. Hairline Champagne Gold architectural rule reveal
      gsap.utils.toArray<HTMLElement>('[data-gsap="gold-line"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // 3. Staggered editorial card & copy choreography
      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 4. Desktop-only subtle parallax scrub for large architectural media
      const mm = gsap.matchMedia();
      mm.add('(min-width: 769px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-gsap="parallax"]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
              },
            }
          );
        });
      });
    });

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
