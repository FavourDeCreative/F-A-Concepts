"use client";

import { useEffect, useRef } from "react";
import gsap from "@/lib/gsap";
import { FaWhatsapp } from "react-icons/fa";

interface Props {
  service: string;
}

export default function FloatingWhatsapp({ service }: Props) {
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pulseRef.current) return;

    const tween = gsap.to(pulseRef.current, {
      scale: 1.08,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: "power1.inOut",
    });

    return () => {
      tween.kill();
    };
  }, []);

  const message = encodeURIComponent(
    `Hello Favouritech Auto Concepts, I'm interested in your ${service} service and would like to book an appointment.`,
  );

  return (
    <div ref={pulseRef} className="fixed bottom-8 right-8 z-50 h-16 w-16">
      <a
        href={`https://wa.me/2348012345678?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire about this service on WhatsApp"
        className="flex h-full w-full items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-110"
      >
        <FaWhatsapp size={34} />
      </a>
    </div>
  );
}
