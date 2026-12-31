import "server-only";
import { adminDb } from "./firebase-admin";
import { getImageUrl } from "./images";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  imageUrl?: string;
  isActive: boolean;
}

export async function getProducts(): Promise<Product[]> {
  const snapshot = await adminDb.collection("products").where("published", "==", true).get();

  return snapshot.docs.map((document) => {
    const data = document.data();

    return {
      id: document.id,
      name: data.name ?? "",
      slug: data.slug ?? "",
      category: data.category ?? "",
      price: data.price ?? 0,
      stock: data.stock ?? 0,
      description: data.description ?? "",
      imageUrl: getImageUrl(data.images?.[0]),
      isActive: true,
    };
  });
}