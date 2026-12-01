import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollRevealObserver
 * Applies smooth directional reveal transitions (left-to-right for text/content
 * and up-to-bottom / vertical glide for images and cards) across all pages while
 * scrolling both down and up.
 */
export default function ScrollRevealObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const observedSet = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add('is-revealed');
          } else {
            // Track exit direction so re-entering on scroll up glides top-to-bottom
            if (entry.boundingClientRect.top < 0) {
              el.setAttribute('data-reveal-dir', 'from-top');
            } else {
              el.removeAttribute('data-reveal-dir');
            }
            el.classList.remove('is-revealed');
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -15px 0px',
      }
    );

    const registerElements = () => {
      const main = document.querySelector('main');
      if (!main) return;

      // 1. Section headers, headings & key text blocks -> Left-to-Right reveal
      const textTargets = main.querySelectorAll(
        'section h1, section h2, section > div > div:first-child > p, section .space-y-4:not(.grid), section .space-y-5:not(.grid)'
      );

      textTargets.forEach((el) => {
        if (
          observedSet.has(el) ||
          el.closest('.animate-marquee') ||
          el.closest('[class*="fixed"]') ||
          el.className.includes('sticky')
        ) {
          return;
        }
        observedSet.add(el);
        el.classList.add('sr-reveal', 'sr-left');
        observer.observe(el);
      });

      // 2. Grid columns, cards & image containers -> Up-to-Bottom / Left-to-Right alternating reveal
      const blockTargets = main.querySelectorAll(
        'section .grid > div, section img'
      );

      blockTargets.forEach((el, index) => {
        if (
          observedSet.has(el) ||
          el.closest('.animate-marquee') ||
          el.closest('[class*="fixed"]') ||
          el.className.includes('sticky')
        ) {
          return;
        }

        // Skip tall multi-section wrappers to avoid keeping large blocks hidden
        if (el.tagName !== 'IMG' && el.offsetHeight > window.innerHeight * 0.92) {
          return;
        }

        // If an img is inside an already-observed grid card, animate the card instead of double-animating
        if (el.tagName === 'IMG' && el.closest('.sr-reveal')) {
          return;
        }

        observedSet.add(el);
        el.classList.add('sr-reveal');
        if (el.tagName === 'IMG') {
          el.classList.add('sr-vertical');
        } else {
          el.classList.add(index % 2 === 0 ? 'sr-left' : 'sr-vertical');
        }
        observer.observe(el);
      });
    };

    // Initial scan after route render
    const rafId = requestAnimationFrame(registerElements);

    // Watch for dynamic tab switches / lazy rendered components inside <main>
    const mainEl = document.querySelector('main');
    const mutationObserver = mainEl
      ? new MutationObserver(() => {
          registerElements();
        })
      : null;

    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (mutationObserver) {
        mutationObserver.disconnect();
      }
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
