"use client";

import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";

export default function BlogHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="blog-hero-badge"]', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="blog-hero-title"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="blog-hero-text"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        scrollTrigger: revealOnScroll(heroRef.current),
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="w-full pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <span
          data-gsap="blog-hero-badge"
          className="inline-flex rounded-full border px-5 py-2 text-sm font-semibold"
        >
          FAC BLOG
        </span>

        <h1
          data-gsap="blog-hero-title"
          className="mt-6 text-3xl font-bold leading-tight sm:mt-8 sm:text-4xl md:text-7xl tt3"
        >
          Insights, Tips &
          <br />
          Automotive Guides
        </h1>

        <p
          data-gsap="blog-hero-text"
          className="mx-auto mt-6 max-w-3xl text-base opacity-80 sm:mt-8 sm:text-lg txt3"
        >
          Discover expert advice on vehicle diagnostics, maintenance, repairs,
          infotainment systems, premium upgrades, detailing and everything you
          need to keep your vehicle performing at its best.
        </p>
      </div>
    </section>
  );
}
