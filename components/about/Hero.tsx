"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "@/lib/gsap";

import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-about-gsap="hero-subtitle"]', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from('[data-about-gsap="hero-title"]', {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from('[data-about-gsap="hero-text"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from('[data-about-gsap="hero-buttons"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background Image */}

      <Image
        src="/about/about-bg.png"
        alt="Favouritech Auto Concepts"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-0">
        <span
          data-about-gsap="hero-subtitle"
          className="inline-flex rounded-full border border-white/30 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md sm:px-5 sm:text-sm"
        >
          ABOUT FAVOURITECH AUTO CONCEPTS
        </span>

        <h1
          data-about-gsap="hero-title"
          className="mt-6 max-w-4xl text-4xl font-bold leading-tight text-white sm:mt-8 sm:text-5xl md:text-7xl"
        >
          Driving Innovation.
          <br />
          Delivering Excellence.
        </h1>

        <p
          data-about-gsap="hero-text"
          className="mt-6 max-w-3xl text-base leading-7 text-gray-300 sm:mt-8 sm:text-lg sm:leading-8 md:text-xl"
        >
          Favouritech Auto Concepts specializes in premium automotive
          diagnostics, repairs, infotainment installations, electrical
          solutions, detailing, tinting, and vehicle upgrades. We combine modern
          technology with skilled craftsmanship to give every customer an
          exceptional experience.
        </p>

        <div
          data-about-gsap="hero-buttons"
          className="mt-8 flex flex-wrap gap-3 sm:mt-12 sm:gap-5"
        >
          <Link
            href="/services"
            className="flex items-center gap-3 rounded-full bg-red-700 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105 sm:px-8 sm:py-4"
          >
            Explore Services
            <FaArrowRight />
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-3 rounded-full border border-white px-6 py-3 font-semibold text-white transition duration-300 hover:bg-white hover:text-black sm:px-8 sm:py-4"
          >
            <FaPhoneAlt />
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
