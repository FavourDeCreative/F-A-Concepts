import { cache } from "react";
import { adminDb } from "./firebase-admin";

export const getPosts = cache(async () => {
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
        title: data.title as string,
        slug: { current: data.slug as string },
        excerpt: (data.excerpt ?? "") as string,
        publishedAt: (data.publishedAt ?? data.createdAt).toDate().toISOString() as string,
        featured: data.featured === true,
        coverImage: { url: (data.coverImage?.url ?? "") as string },
        body: data.body ?? [],
        author: author
          ? {
              _id: data.authorId as string,
              name: author.name,
              role: author.role,
              image: author.image ?? null,
              bio: author.bio ?? [],
            }
          : null,
        categories: ((data.categoryIds ?? []) as string[]).flatMap((id) => {
          const category = categoryMap.get(id);
          return category ? [{ title: category.title, slug: { current: category.slug } }] : [];
        }),
      };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});