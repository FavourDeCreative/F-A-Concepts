"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaShoppingBag,
  FaSearch,
  FaArrowRight,
  FaShoppingCart,
  FaTools,
} from "react-icons/fa";

import type { Product } from "@/lib/products";

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) {
          throw new Error(
            `Product request failed with status ${response.status}.`,
          );
        }
        const data: Product[] = await response.json();
        setProducts(data);
      } catch {
        setError("We couldn't load our products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const term = search.toLowerCase();

    return (
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
            <section className="relative overflow-hidden border-b border-zinc-800 bg-zinc-950 px-4 pb-10 pt-28 md:px-6 md:pb-14 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl text-2xl font-bold leading-tight sm:text-3xl md:text-5xl">
            Everything Your
            <span className="block text-red-500">Vehicle Needs.</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm text-gray-400 md:text-base">
            Discover quality automotive accessories, infotainment systems,
            lighting solutions and essential vehicle products.
          </p>

          <a
            href="#products"
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#b0060d] px-6 py-3 text-sm font-semibold transition hover:scale-105 hover:bg-red-700"
          >
            Explore Products
            <FaArrowRight />
          </a>
        </div>

        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-600/10 blur-3xl" />
      </section>

      {/* PRODUCTS */}
      <section id="products" className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-2xl font-bold md:text-3xl">
            Shop Automotive Products
          </h2>

          <div className="relative w-full md:max-w-sm">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border border-zinc-700 bg-zinc-900 py-3 pl-12 pr-5 text-white outline-none transition focus:border-red-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-red-500" />
              <p className="mt-5 text-gray-400">
                Loading automotive products...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center">
            <p className="text-red-400">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-red-600 px-6 py-3 font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 px-6 py-20 text-center">
            <FaShoppingBag className="mx-auto text-5xl text-red-500" />

            <h3 className="mt-6 text-2xl font-bold">
              {search ? "No Products Found" : "Products Coming Soon"}
            </h3>

            <p className="mt-3 text-gray-400">
              {search
                ? "Try another search term."
                : "We're preparing our automotive collection. Check back soon."}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-500">
              {filteredProducts.length} products available
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-red-500/50"
                >
                  <Link
                    href={`/shop/${product.id}`}
                    className="flex h-full flex-col"
                  >
                    <div className="flex aspect-square items-center justify-center overflow-hidden bg-zinc-900">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <FaTools className="text-3xl text-zinc-700" />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-3">
                      <h3 className="line-clamp-2 text-sm font-semibold">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-sm font-bold">
                        {formatPrice(product.price)}
                      </p>

                      <div className="mt-auto pt-3">
                        <span className="flex w-full items-center justify-center gap-2 rounded-full bg-[#b0060d] px-2 py-2 text-xs font-semibold transition group-hover:bg-red-700">
                          <FaShoppingCart />
                          {product.stock > 0 ? "Order" : "Out of Stock"}
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {/* FOOTER CTA */}
      <section className="border-t border-zinc-800 bg-zinc-950 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Need Help Choosing a Product?</h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Contact our team for assistance finding the right automotive
          accessories and solutions for your vehicle.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
        >
          Contact Our Team
          <FaArrowRight />
        </Link>
      </section>
    </main>
  );
}