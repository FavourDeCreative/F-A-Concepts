import { getServices } from "@/lib/content";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { FaCheckCircle } from "react-icons/fa";

import ServiceBreadcrumb from "@/components/services/ServiceBreadcrumb";
import ServiceProjects from "@/components/services/serviceProjects";
import RelatedServices from "@/components/services/RelatedServices";
import FloatingWhatsapp from "@/components/services/FloatingWhatsapp";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const service = (await getServices()).find((item) => item.slug.current === slug);

  if (!service) {
    return {
      title: "Service Not Found | Favouritech Auto Concepts",
    };
  }

  return {
    title: `${service.title} | Favouritech Auto Concepts`,
    description: service.shortDescription,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;

  const service = (await getServices()).find((item) => item.slug.current === slug);

  if (!service) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 pt-20">
        <h1 className="text-3xl font-bold sm:text-4xl">Service Not Found</h1>
      </main>
    );
  }

  return (
    <>
      <main className="pb-16 pt-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <ServiceBreadcrumb title={service.title} />

          <div className="relative h-[280px] overflow-hidden rounded-[20px] sm:h-[400px] md:h-[500px]">
            <Image
              src={service.coverImage.url}
              alt={service.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <section className="mt-10">
            <h1 className="break-words text-3xl font-bold sm:text-4xl md:text-5xl">
              {service.title}
            </h1>

            <p className="mt-6 max-w-4xl text-lg opacity-80">
              {service.shortDescription}
            </p>
          </section>

          <section className="mt-20">
            <h2 className="mb-8 text-2xl font-bold sm:text-3xl">
              About This Service
            </h2>

            <article className="prose max-w-none">
              <PortableText value={service.description} />
            </article>
          </section>

          {service.benefits?.length > 0 && (
            <section className="mt-20">
              <h2 className="mb-8 text-2xl font-bold sm:text-3xl">Benefits</h2>

              <div className="grid gap-6 md:grid-cols-2">
                {service.benefits.map((benefit: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-2xl border p-6"
                  >
                    <FaCheckCircle className="text-green-500" />

                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <ServiceProjects slug={slug} />

          <RelatedServices slug={slug} />

          <section className="mt-24 rounded-[20px] border p-6 text-center sm:p-8 md:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
              Need This Service?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl opacity-80">
              Book an appointment today and let our experts deliver professional
              automotive solutions tailored to your vehicle.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/contact"
                className="rounded-full border px-5 py-3 font-semibold sm:px-8 sm:py-4"
              >
                Book Appointment
              </Link>

              <Link
                href="/projects"
                className="rounded-full border px-5 py-3 font-semibold sm:px-8 sm:py-4"
              >
                View Our Projects
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FloatingWhatsapp service={service.title} />
    </>
  );
}

export const revalidate = 60;
