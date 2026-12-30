import { getProducts } from "@/lib/products";

export const revalidate = 60;

export async function GET() {
  try {
    return Response.json(await getProducts());
  } catch (error) {
    console.error("Unable to load products from Firestore.", error);
    return Response.json(
      { error: "Unable to load products." },
      { status: 500 },
    );
  }
}
