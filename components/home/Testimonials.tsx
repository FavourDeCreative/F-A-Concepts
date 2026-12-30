"use client";

import { useEffect, useRef, useState } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import type { Testimonial } from "@/lib/content";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardTweenRef = useRef<gsap.core.Tween | null>(null);
  const [current, setCurrent] = useState(0);

  // Entry animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-testimonial-gsap="title"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: revealOnScroll(sectionRef.current, "top 80%"),
      });
      gsap.from('[data-testimonial-gsap="card"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        scrollTrigger: revealOnScroll(sectionRef.current, "top 80%"),
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      cardTweenRef.current?.kill();
      cardTweenRef.current = null;
    };
  }, []);

  if (testimonials.length === 0) return null;

  const animateCard = (callback: () => void) => {
    const card = cardRef.current;
    if (!card) return;

    cardTweenRef.current?.kill();
    cardTweenRef.current = gsap.to(card, {
      opacity: 0,
      y: 20,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        callback();
        cardTweenRef.current = gsap.fromTo(
          card,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
        );
      },
    });
  };

  const prev = () => {
    animateCard(() =>
      setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1)),
    );
  };

  const next = () => {
    animateCard(() =>
      setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1)),
    );
  };

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="w-full py-24 px-6">
      {/* Header */}
      <div className="text-center mb-14">
        <h2
          data-testimonial-gsap="title"
          className="text-3xl font-bold sm:text-4xl md:text-5xl txt2"
        >
          What Clients Say
        </h2>
        <p className="mt-4 text-lg opacity-80">
          Real feedback from FAC customers
        </p>
      </div>

      {/* Card + Controls */}
      <div className="flex items-center justify-center gap-6 md:gap-10">
        {/* Prev Button */}
        <button
          onClick={prev}
          className="rounded-full border bg-white/10 backdrop-blur-md p-4 hover:bg-white/20 transition gd"
          aria-label="Previous testimonial"
        >
          <FaChevronLeft size={18} />
        </button>

        {/* Card */}
        <div
          ref={cardRef}
          data-testimonial-gsap="card"
          className="flex w-full max-w-lg flex-col gap-5 rounded-2xl border bg-white/5 p-8 backdrop-blur-md gd"
        >
          {/* Quote */}
          <FaQuoteLeft className="opacity-60 text-2xl" />

          {/* Message */}
          <p className="text-sm leading-relaxed opacity-90">{t.message}</p>

          {/* Stars */}
          <div className="flex gap-1 text-yellow-400">
            {Array.from({ length: t.rating }).map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          {/* Avatar + Name + Title + Date */}
          <div className="flex items-center gap-4 mt-2">
            {t.avatar ? (
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover border gd"
              />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-full border gd">
                {t.name.charAt(0)}
              </span>
            )}
            <div>
              <p className="font-semibold">{t.name}</p>
              {t.role && <p className="text-xs opacity-60">{t.role}</p>}
              {t.date && (
                <p className="text-xs opacity-50 mt-0.5">
                  {new Date(t.date).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={next}
          className="rounded-full border bg-white/10 backdrop-blur-md p-4 hover:bg-white/20 transition gd"
          aria-label="Next testimonial"
        >
          <FaChevronRight size={18} />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => animateCard(() => setCurrent(i))}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-white w-6" : "bg-white/30"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
