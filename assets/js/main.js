/**
 * main.js
 * Shared behavior across every page of the portfolio:
 *   1. Mobile nav toggle (hamburger button in the site header)
 *   2. Scrollspy: highlights the active link in a page's table of contents
 *      (.doc-toc or .site-nav) as the user scrolls past each <section id="...">
 *
 * No frameworks, no build step -- plain DOM APIs so this can be dropped
 * into any static page in the site and just work.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------------------
   * 1. Mobile nav toggle
   * ------------------------------------------------------------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      siteNav.classList.toggle('open');
      const isOpen = siteNav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the mobile menu after a link is tapped, so navigating
    // to a new section doesn't leave the menu awkwardly open.
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 2. Scrollspy for in-page table of contents (project doc pages)
   * ------------------------------------------------------------------- */
  const tocLinks = document.querySelectorAll('.doc-toc a');
  const sections = document.querySelectorAll('.doc-content section[id]');

  if (tocLinks.length && sections.length && 'IntersectionObserver' in window) {
    const activateLink = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
});
