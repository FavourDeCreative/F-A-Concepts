"use client";

import { useEffect, useRef } from "react";
import gsap, { revealOnScroll } from "@/lib/gsap";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import type { Project } from "@/lib/content";

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="featured-projects-title"]', {
        y: 40,
        opacity: 0,
        duration: 1,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });

      gsap.from('[data-gsap="featured-projects-subtitle"]', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });

      gsap.from('[data-gsap="featured-project-card"]', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        delay: 0.3,
        scrollTrigger: revealOnScroll(sectionRef.current),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24 px-6">

      {/* Header */}
      <div className="text-center mb-12">
        <h2
          data-gsap="featured-projects-title"
          className="text-3xl font-bold sm:text-4xl md:text-5xl txt2"
        >
          Featured Projects
        </h2>

        <p
          data-gsap="featured-projects-subtitle"
          className="mt-4 text-lg opacity-80"
        >
          Real work. Real transformations.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {projects.map((project) => (
          <Link
            key={project._id}
            href={`/projects/${project.slug.current}`}
            data-gsap="featured-project-card"
            className="group relative overflow-hidden rounded-2xl border bg-white/5 backdrop-blur-md gd"
          >
            {/* Image */}
            <div className="h-56 w-full overflow-hidden">
              <img
                src={project.coverImage.url}
                alt={project.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            {/* Overlay content */}
            <div className="p-5">
              <span className="text-xs opacity-70">
                {project.service?.title ?? "Automotive Project"}
              </span>

              <h3 className="mt-2 text-lg font-semibold leading-snug">
                {project.title}
              </h3>

              <div className="mt-4 flex items-center gap-2 text-sm opacity-80 group-hover:opacity-100 transition">
                View Project <FaArrowRight />
              </div>
            </div>

            {/* hover glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-black/40 to-transparent" />
          </Link>
        ))}

      </div>
    </section>
  );
}