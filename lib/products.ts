
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "./firebase-admin";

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
  try {
    const productsRef = collection(db, "products");

    const productsQuery = query(
      productsRef,
      where("isActive", "==", true)
    );

    const snapshot = await getDocs(productsQuery);

    return snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    })) as Product[];

  } catch (error) {
    console.error("Error fetching products:", error);
    throw new Error("Unable to load products.");
  }
}
