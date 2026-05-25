'use client';

import { useEffect } from 'react';

export default function Interactive() {
  useEffect(() => {
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = String(new Date().getFullYear());

    const nav = document.getElementById('nav');
    const onScroll = () => {
      if (!nav) return;
      if (window.scrollY > 40) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobile-menu') as HTMLElement | null;
    const onToggle = () => {
      if (!nav || !toggle || !menu) return;
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
    };
    const linkCloseHandlers: Array<{ el: HTMLAnchorElement; fn: () => void }> = [];
    if (toggle && menu) {
      toggle.addEventListener('click', onToggle);
      menu.querySelectorAll('a').forEach((a) => {
        const link = a as HTMLAnchorElement;
        const fn = () => {
          nav?.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          menu.hidden = true;
        };
        link.addEventListener('click', fn);
        linkCloseHandlers.push({ el: link, fn });
      });
    }

    const heroReveals = document.querySelectorAll<HTMLElement>('.hero .reveal');
    const heroTimers: number[] = [];
    heroReveals.forEach((el) => {
      const d = parseInt(el.getAttribute('data-delay') || '0', 10);
      const t = window.setTimeout(() => el.classList.add('in'), d + 80);
      heroTimers.push(t);
    });

    const autoTargets = document.querySelectorAll<HTMLElement>(
      '.section-head, .card, .svc, .stream, .tech-list li, .market-row, .why-card, .engage-card, .promise-grid'
    );
    autoTargets.forEach((el) => el.classList.add('reveal'));

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      autoTargets.forEach((el) => io!.observe(el));
    } else {
      autoTargets.forEach((el) => el.classList.add('in'));
    }

    const heroVideo = document.querySelector<HTMLVideoElement>('.hero-video');
    const onVideoError = () => {
      if (heroVideo) heroVideo.style.display = 'none';
    };
    heroVideo?.addEventListener('error', onVideoError);

    return () => {
      window.removeEventListener('scroll', onScroll);
      toggle?.removeEventListener('click', onToggle);
      linkCloseHandlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
      heroTimers.forEach((t) => window.clearTimeout(t));
      io?.disconnect();
      heroVideo?.removeEventListener('error', onVideoError);
    };
  }, []);

  return null;
}
