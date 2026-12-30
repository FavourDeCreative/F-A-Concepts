import "server-only";
import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import { adminDb } from "./firebase-admin";
import { getImageUrl } from "./images";

export interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt: string;
  publishedAt: string;
  featured: boolean;
  coverImage: { url: string };
  body: PortableTextBlock[];
  author: {
    _id: string;
    name: string;
    role: string;
    image: string;
    bio: PortableTextBlock[];
  } | null;
  categories: { title: string; slug: { current: string } }[];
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

export const getPosts = cache(async (): Promise<Post[]> => {
  const [posts, categories, authors] = await Promise.all([
    adminDb.collection("posts").where("published", "==", true).get(),
    adminDb.collection("categories").get(),
    adminDb.collection("authors").get(),
  ]);

  const categoryMap = new Map(categories.docs.map((d) => [d.id, d.data()]));
  const authorMap = new Map(authors.docs.map((d) => [d.id, d.data()]));

  return posts.docs
    .map((doc) => {
      const data = doc.data();
      const author = authorMap.get(data.authorId);

      return {
        _id: doc.id,
        title: typeof data.title === "string" ? data.title : "",
        slug: {
          current:
            typeof data.slug === "string"
              ? data.slug
              : typeof data.slug?.current === "string"
                ? data.slug.current
                : "",
        },
        excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
        publishedAt: toIsoString(data.publishedAt ?? data.createdAt),
        featured: data.featured === true,
        coverImage: { url: getImageUrl(data.coverImage) },
        body: Array.isArray(data.body) ? data.body : [],
        author: author
          ? {
              _id: typeof data.authorId === "string" ? data.authorId : "",
              name: typeof author.name === "string" ? author.name : "",
              role: typeof author.role === "string" ? author.role : "",
              image: getImageUrl(author.image),
              bio: Array.isArray(author.bio) ? author.bio : [],
            }
          : null,
        categories: (Array.isArray(data.categoryIds) ? data.categoryIds : []).flatMap(
          (id: unknown) => {
            if (typeof id !== "string") return [];
            const category = categoryMap.get(id);
            return category
              ? [
                  {
                    title:
                      typeof category.title === "string" ? category.title : "",
                    slug: {
                      current:
                        typeof category.slug === "string"
                          ? category.slug
                          : typeof category.slug?.current === "string"
                            ? category.slug.current
                            : "",
                    },
                  },
                ]
              : [];
          },
        ),
      };
    })
    .filter((post) => post.title && post.slug.current)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});