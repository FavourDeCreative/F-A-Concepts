"use client";

import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaDirections, FaMapMarkedAlt } from "react-icons/fa";

export default function ContactMap() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="contact-map-title"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });

      gsap.from('[data-gsap="contact-map-card"]', {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mb-14 text-center">
          <h2
            data-gsap="contact-map-title"
            className="text-3xl font-bold text-[var(--pc)] sm:text-4xl md:text-5xl"
          >
            Visit Our Workshop
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg opacity-80 txt3">
            Stop by our workshop for diagnostics, repairs, premium upgrades,
            infotainment installations, tinting, detailing and more.
          </p>
        </div>

        {/* Map */}

        <div
          data-gsap="contact-map-card"
          className="overflow-hidden rounded-[25px] border gd"
        >
          <iframe
            src="
            https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7925.872271719471!2d3.318057665800323!3d6.654838123360079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b96b462b00c6f%3A0xf96c0ecdd7eb10a5!2sFagba%20(Garri%20Market%20Area)!5e0!3m2!1sen!2sng!4v1783024328254!5m2!1sen!2sng"
            width="1000"
            height="550"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Buttons */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="https://maps.app.goo.gl/FRhic3zCdzvDXhgw8"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition btn1"
          >
            <FaDirections />
            Get Directions
          </a>

          <a
            href="https://maps.app.goo.gl/FRhic3zCdzvDXhgw8"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full border px-8 py-4 font-semibold transition btn2"
          >
            <FaMapMarkedAlt />
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
