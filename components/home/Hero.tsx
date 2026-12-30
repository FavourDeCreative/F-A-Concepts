
"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaCalendarCheck, FaStore } from "react-icons/fa";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="home-hero-title"]', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="home-hero-text"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });

      gsap.from('[data-gsap="home-hero-buttons"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: revealOnScroll(heroRef.current),
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-bg.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-0">
        <h1
          data-gsap="home-hero-title"
          className="text-4xl font-bold text-white sm:text-5xl md:text-7xl txt"
        >
          Welcome to <br></br>
          <span className="text-3xl sm:text-4xl md:text-5xl txt2">
            Favouritech Auto Concepts
          </span>
        </h1>

        <p
          data-gsap="home-hero-text"
          className="mt-6 max-w-2xl text-lg text-white md:text-xl"
        >
          Driving Innovation. Enhancing Performance.
        </p>

        <div
          data-gsap="home-hero-buttons"
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/contact"
            className="flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition btn1"
          >
            <FaCalendarCheck size={18} />
            Book An Appointment
          </Link>

          <Link
            href="/shop"
            className="flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition btn2"
          >
            <FaStore size={18} />
            Visit Our Shop
          </Link>
        </div>
      </div>
    </section>
  );
}
