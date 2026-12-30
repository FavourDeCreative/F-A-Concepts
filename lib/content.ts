import "server-only";
import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import { adminDb } from "./firebase-admin";
import { getImageUrl } from "./images";

export interface Service {
  _id: string;
  title: string;
  slug: { current: string };
  coverImage: { url: string };
  shortDescription: string;
  description: PortableTextBlock[];
  benefits: string[];
  order: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  vehicle: string;
  completedAt: string;
  featured: boolean;
  coverImage: { url: string };
  gallery: { url: string }[];
  description: PortableTextBlock[];
  service: { title: string; slug: { current: string } } | null;
}

function getSlug(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "current" in value) {
    return typeof value.current === "string" ? value.current : "";
  }
  return "";
}

function toIsoString(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (value && typeof value === "object" && "toDate" in value) {
    const toDate = value.toDate;
    if (typeof toDate === "function") {
      const date = toDate.call(value);
      if (date instanceof Date) return date.toISOString();
    }
  }
  if (typeof value === "string" || typeof value === "number") {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString();
  }
  return "";
}

async function getPublished(collection: string) {
  const snapshot = await adminDb
    .collection(collection)
    .where("published", "==", true)
    .get();

  return snapshot.docs
    .map((doc) => ({ id: doc.id, data: doc.data() }))
    .filter(({ data }) => getSlug(data.slug) && getImageUrl(data.coverImage));
}

export const getServices = cache(async (): Promise<Service[]> => {
  const services = await getPublished("services");

  return services
    .map(({ id, data }) => ({
      _id: id,
      title: typeof data.title === "string" ? data.title : "",
      slug: { current: getSlug(data.slug) },
      coverImage: { url: getImageUrl(data.coverImage) },
      shortDescription: data.shortDescription ?? "",
      description: data.description ?? [],
      benefits: data.benefits ?? [],
      order: data.order ?? 999,
    }))
    .sort((a, b) => Number(a.order) - Number(b.order));
});

export const getProjects = cache(async (): Promise<Project[]> => {
  const [projects, services] = await Promise.all([
    getPublished("projects"),
    getServices(),
  ]);

  return projects
    .map(({ id, data }) => {
      const service = services.find((s) => s._id === data.serviceId);

      return {
        _id: id,
        title: typeof data.title === "string" ? data.title : "",
        slug: { current: getSlug(data.slug) },
        vehicle: data.vehicle ?? "",
        completedAt: toIsoString(data.completedAt),
        featured: data.featured === true,
        coverImage: { url: getImageUrl(data.coverImage) },
        gallery: Array.isArray(data.gallery)
          ? data.gallery
              .map((image: unknown) => ({ url: getImageUrl(image) }))
              .filter((image) => image.url)
          : [],
        description: data.description ?? [],
        service: service ? { title: service.title, slug: service.slug } : null,
      };
    })
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
});

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  date: string;
  message: string;
  rating: number;
  avatar: string;
}

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const snapshot = await adminDb.collection("testimonials").get();

  return snapshot.docs
    .map((doc) => {
      const data = doc.data();
      return {
        _id: doc.id,
        name: typeof data.name === "string" ? data.name : "",
        role: typeof data.role === "string" ? data.role : "",
        date: toIsoString(data.date ?? data.createdAt),
        message:
          typeof data.review === "string"
            ? data.review
            : typeof data.message === "string"
              ? data.message
              : "",
        rating: typeof data.rating === "number" ? data.rating : 5,
        avatar: getImageUrl(data.avatar ?? data.image ?? data.imageUrl),
      };
    })
    .filter((testimonial) => testimonial.name && testimonial.message)
    .sort((a, b) => b.date.localeCompare(a.date));
});
