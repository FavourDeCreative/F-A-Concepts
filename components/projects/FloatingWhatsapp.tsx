"use client";

import { useEffect, useRef } from "react";
import gsap from "@/lib/gsap";
import { FaWhatsapp } from "react-icons/fa";

interface Props {
  project: string;
}

export default function FloatingWhatsapp({ project }: Props) {
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pulseRef.current) return;

    const tween = gsap.to(pulseRef.current, {
      scale: 1.1,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    return () => {
      tween.kill();
    };
  }, []);

  const message = encodeURIComponent(
    `Hello Favouritech Auto Concepts, I'm interested in your "${project}" project and would like to make an enquiry.`,
  );

  return (
    <div ref={pulseRef} className="fixed bottom-8 right-8 z-50 h-16 w-16">
      <a
        href={`https://wa.me/234XXXXXXXXXX?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire about this project on WhatsApp"
        className="flex h-full w-full items-center justify-center rounded-full bg-green-500 text-3xl text-white shadow-xl transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
