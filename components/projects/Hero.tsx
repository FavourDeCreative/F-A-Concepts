"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaArrowRight } from "react-icons/fa";

export default function ProjectsHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="projects-breadcrumb"]', {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });
      gsap.from('[data-gsap="projects-title"]', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });
      gsap.from('[data-gsap="projects-text"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });
      gsap.from('[data-gsap="projects-button"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden lg:min-h-[60vh]"
      id="hero"
    >
      <img
        src="/projects/project-hero.jpg"
        alt="FAC Projects"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-0">
        <div
          data-gsap="projects-breadcrumb"
          className="mb-6 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-md"
        >
          <span className="text-sm">Home / Projects</span>
        </div>

        <h1
          data-gsap="projects-title"
          className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl tt3"
        >
          Our Projects
        </h1>

        <p
          data-gsap="projects-text"
          className="mt-5 max-w-3xl text-base sm:mt-6 sm:text-lg md:text-xl txt"
        >
          Every vehicle tells a story. Explore our portfolio of completed
          automotive upgrades, repairs, diagnostics, tinting, infotainment
          installations, and premium customizations carried out by Favouritech
          Auto Concepts.
        </p>

        <div data-gsap="projects-button">
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-105 sm:mt-10 sm:px-8 sm:py-4 btn1"
          >
            Start Your Project <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
