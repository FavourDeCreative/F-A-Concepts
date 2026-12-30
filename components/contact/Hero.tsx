"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaCalendarCheck, FaPhoneAlt } from "react-icons/fa";

export default function ContactHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="contact-hero-title"]', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="contact-hero-text"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="contact-hero-buttons"]', {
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
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden lg:min-h-[60vh]"
    >
      {/* Background */}
      <img
        src="/hero-bg.jpg"
        alt="Contact Favouritech Auto Concepts"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center text-white sm:px-6 lg:py-0">
        <h1
          data-gsap="contact-hero-title"
          className="text-4xl font-bold sm:text-5xl md:text-6xl txt2"
        >
          Get In Touch
        </h1>

        <p
          data-gsap="contact-hero-text"
          className="mx-auto mt-5 max-w-2xl text-base sm:mt-6 sm:text-lg md:text-xl"
        >
          Whether you need diagnostics, repairs, infotainment upgrades, tinting,
          detailing or premium vehicle enhancements, our team is ready to help.
        </p>

        <div
          data-gsap="contact-hero-buttons"
          className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4"
        >
          <Link
            href="#contact-form"
            className="flex items-center gap-3 rounded-full px-6 py-3 font-semibold transition sm:px-8 sm:py-4 btn1"
          >
            <FaCalendarCheck />
            Book Appointment
          </Link>

          <a
            href="tel:+2348167624681"
            className="flex items-center gap-3 rounded-full border px-6 py-3 font-semibold backdrop-blur-md transition sm:px-8 sm:py-4 btn2"
          >
            <FaPhoneAlt />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
