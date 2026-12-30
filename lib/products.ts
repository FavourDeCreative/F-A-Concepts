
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
  const snapshot = await adminDb
    .collection("products")
    .where("isActive", "==", true)
    .get();

  return snapshot.docs.map((document) => {
    const data = document.data();

    return {
      id: document.id,
      name: typeof data.name === "string" ? data.name : "",
      slug: typeof data.slug === "string" ? data.slug : "",
      category: typeof data.category === "string" ? data.category : "",
      price: typeof data.price === "number" ? data.price : 0,
      stock: typeof data.stock === "number" ? data.stock : 0,
      description:
        typeof data.description === "string" ? data.description : "",
      imageUrl: getImageUrl(data.imageUrl ?? data.image),
      isActive: data.isActive === true,
    };
  });
}
