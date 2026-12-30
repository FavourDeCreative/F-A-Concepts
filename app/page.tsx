import { getProjects, getServices, getTestimonials } from "@/lib/content";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default async function HomePage() {
  const [services, projects, testimonials] = await Promise.all([
    getServices(),
    getProjects(),
    getTestimonials(),
  ]);

  return (
    <main>
      <Hero />
      <Services services={services} />
      <FeaturedProjects
        projects={projects.filter((project) => project.featured).slice(0, 4)}
      />
      <Testimonials testimonials={testimonials} />
      <CTA />
    </main>
  );
}

export const revalidate = 60;
