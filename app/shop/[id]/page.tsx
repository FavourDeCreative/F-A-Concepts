import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/products";
import ProductGallery from "@/components/shop/ProductGallery";

export const revalidate = 60;

interface Props {
  params: Promise<{ id: string }>;
}

async function findProduct(id: string) {
  return (await getProducts()).find((product) => product.id === id);
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct((await params).id);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | Favouritech Auto Concepts`,
    description: `${formatPrice(product.price)}. ${product.description}`.slice(0, 160),
    openGraph: {
      title: product.name,
      description: formatPrice(product.price),
      images: product.imageUrl ? [product.imageUrl] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await findProduct((await params).id);
  if (!product) notFound();

  const link = `https://www.faconcepts.com.ng/shop/${product.id}`;
  const message = `Hello FAC, I'm interested in ${product.name} (${formatPrice(product.price)}). Is it available?\n${link}`;

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-6 py-32 md:grid-cols-2">
            <ProductGallery images={product.images} name={product.name} />

      <div className="flex flex-col gap-5">
        <Link href="/shop" className="w-fit underline">
          Back to shop
        </Link>
        <p className="text-sm uppercase">{product.category}</p>
        <h1 className="text-4xl font-bold">{product.name}</h1>
        <p className="text-2xl font-bold">{formatPrice(product.price)}</p>
        <p className="whitespace-pre-line">{product.description}</p>

        {product.stock > 0 ? (
          <a
            href={`https://wa.me/2349112718068?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-full border px-8 py-4 font-semibold"
          >
            Order on WhatsApp
          </a>
        ) : (
          <p className="font-semibold">Out of Stock</p>
        )}
      </div>
    </main>
  );
}