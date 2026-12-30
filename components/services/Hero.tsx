"use client";

import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";

export default function ServicesHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="services-hero-title"]', {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="services-hero-text"]', {
        y: 30,
        opacity: 0,
        delay: 0.2,
        duration: 1,
        scrollTrigger: revealOnScroll(heroRef.current),
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden lg:min-h-[55vh]"
      id="hero"
    >
      {/* Background */}

      <img
        src="/services/service-bg.jpg"
        alt="Services"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}

      <div className="relative z-10 max-w-4xl px-4 py-24 text-center sm:px-6 lg:py-0">
        <h1
          data-gsap="services-hero-title"
          className="text-4xl font-bold sm:text-5xl md:text-6xl txt2"
        >
          Our Services
        </h1>

        <p
          data-gsap="services-hero-text"
          className="mx-auto mt-5 max-w-2xl text-base text-gray-200 sm:mt-6 sm:text-lg"
        >
          We provide premium automotive diagnostics, repairs, infotainment
          installations and vehicle upgrades designed to enhance performance,
          comfort and style.
        </p>
      </div>
    </section>
  );
}
