"use client";

import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Link from "next/link";
import type { Service } from "@/lib/content";

interface ServicesProps {
  services: Service[];
}

function createAutoScrollTween(
  container: HTMLDivElement,
  oneThird: number,
) {
  return gsap.to(container, {
    scrollLeft: oneThird * 2,
    duration: 18,
    ease: "none",
    repeat: -1,
    onRepeat: () => {
      container.scrollLeft = oneThird;
    },
  });
}

// Triple the list so there's always content on both sides
export default function Services({ services }: ServicesProps) {
  const loopedServices = [...services, ...services, ...services];
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="home-services-title"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });

      gsap.from('[data-gsap="home-service-card"]', {
        x: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto scroll with GSAP — seamless infinite loop
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || services.length === 0) return;

    // Start at the middle set so user can scroll both ways
    if (container.scrollWidth <= container.clientWidth) return;

    const oneThird = container.scrollWidth / 3;
    if (oneThird === 0) return;

    container.scrollLeft = oneThird;

    // Auto-scroll tween
    tweenRef.current = createAutoScrollTween(container, oneThird);

    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
    };
  }, [services.length]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (
      !container ||
      services.length === 0 ||
      container.scrollWidth <= container.clientWidth
    ) {
      return;
    }

    const scrollAmount = 360;
    const oneThird = container.scrollWidth / 3;

    // Pause auto-scroll while user navigates
    tweenRef.current?.kill();

    const newPos =
      container.scrollLeft +
      (direction === "left" ? -scrollAmount : scrollAmount);

    tweenRef.current = gsap.to(container, {
      scrollLeft: newPos,
      duration: 0.5,
      ease: "power2.out",
      onComplete: () => {
        // Reset to middle if near edges
        if (container.scrollLeft >= oneThird * 2) {
          container.scrollLeft = oneThird;
        }
        if (container.scrollLeft <= 0) {
          container.scrollLeft = oneThird;
        }

        // Resume auto-scroll
        tweenRef.current = createAutoScrollTween(container, oneThird);
      },
    });
  };

  return (
    <section ref={sectionRef} className="w-full py-20 px-6">
      {/* Header */}
      <div className="text-center mb-10">
        <h2
          data-gsap="home-services-title"
          className="text-3xl font-bold sm:text-4xl md:text-5xl txt2"
        >
          Our Services
        </h2>
        <p className="mt-4 text-lg opacity-80">Choose a service</p>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Left Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/10 backdrop-blur-md p-3"
        >
          <FaChevronLeft />
        </button>

        {/* Right Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/10 backdrop-blur-md p-3"
        >
          <FaChevronRight />
        </button>

        {/* Scroll Area — hide scrollbar */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-10 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loopedServices.length === 0 ? (
            <p className="w-full py-12 text-center opacity-70">
              Services will appear here soon.
            </p>
          ) : (
            loopedServices.map((service, index) => (
              <Link
                key={`${service._id}-${index}`}
                href={`/services/${service.slug.current}`}
                data-gsap="home-service-card"
                className="min-w-[280px] flex-shrink-0 overflow-hidden rounded-2xl border bg-white/5 backdrop-blur-md gd md:min-w-[340px]"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={service.coverImage.url}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black to-transparent" />
      </div>
    </section>
  );
}
