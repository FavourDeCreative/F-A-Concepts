"use client";

import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import {
  FaWhatsapp,
  FaPhone,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaTiktok,
} from "react-icons/fa6";

const socials = [
  {
    icon: <FaInstagram size={16} />,
    href: "https://instagram.com/favouritechautoconcepts",
    label: "Instagram",
  },
  {
    icon: <FaFacebookF size={16} />,
    href: "https://www.facebook.com/share/1GJRQktXJY/",
    label: "Facebook",
  },
  {
    icon: <FaXTwitter size={16} />,
    href: "https://twitter.com/favouritech",
    label: "X",
  },
  {
    icon: <FaTiktok size={16} />,
    href: "https://tiktok.com/@favouritechautoconcepts",
    label: "TikTok",
  },
];

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gsap="home-cta-title"]',
        {
          y: 50,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: revealOnScroll(sectionRef.current),
        },
      );

      gsap.fromTo(
        '[data-gsap="home-cta-subtitle"]',
        {
          y: 30,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: revealOnScroll(sectionRef.current),
        },
      );

      gsap.fromTo(
        '[data-gsap="home-cta-actions"]',
        {
          y: 30,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.15,
          delay: 0.35,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: revealOnScroll(sectionRef.current),
        },
      );

      gsap.fromTo(
        '[data-gsap="home-cta-socials"]',
        {
          y: 20,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.5,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: revealOnScroll(sectionRef.current),
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-28">
      {/* Background */}
      {/*
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/cta-bg.jpg')",
        }}
      />
      */}

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <h2
          data-gsap="home-cta-title"
          className="text-3xl font-bold leading-tight text-[var(--pc)] sm:text-4xl md:text-6xl"
        >
          Ready to Transform Your Vehicle?
        </h2>

        <p
          data-gsap="home-cta-subtitle"
          className="mt-6 max-w-2xl text-lg txt3"
        >
          From diagnostics and auto electrical repairs to infotainment, ambient
          lighting, tinting and premium upgrades, we're ready to help.
        </p>

        <div
          data-gsap="home-cta-actions"
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://wa.me/2349112718068"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-green-600 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-green-700"
          >
            <FaWhatsapp size={22} />
            Chat on WhatsApp
          </a>

          <a
            href="tel:+2348167624681"
            className="inline-flex items-center gap-3 rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
          >
            <FaPhone size={20} />
            Call Now
          </a>
        </div>

        <div
          data-gsap="home-cta-socials"
          className="mt-12 flex items-center gap-4"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-11 w-11 items-center justify-center rounded-full border transition soc"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
