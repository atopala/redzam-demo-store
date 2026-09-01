"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useProducts, type Product } from "@react-shop/sdk";
import { formatPrice } from "@/lib/format";

const fmt = (n: number) => formatPrice(n, { minimumFractionDigits: 0 });

function RecommendedProductCard({ product }: { product: Product }) {
  const displayPrice = product.price ?? 0;
  const displayCompare = product.comparePrice ?? undefined;
  const hasDiscount = displayCompare && displayCompare > displayPrice;
  const discount = hasDiscount
    ? Math.round(((displayCompare - displayPrice) / displayCompare) * 100)
    : 0;
  const image = product.images?.[0]?.url ?? "/placeholder-product.jpg";

  return (
    <Link href={`/products/${product.id}`} className="group block shop-card">
      <div className="relative overflow-hidden rounded-xl bg-[color:var(--shop-overlay)] aspect-[3/4]">
        <img
          src={image}
          alt={product.title}
          className="shop-card-img w-full h-full object-cover"
        />
        {product.isFeatured && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-[0.14em] uppercase bg-[color:var(--color-primary-600)] text-white px-2.5 py-1 rounded-full">
            Featured
          </span>
        )}
        {hasDiscount && (
          <span className="absolute top-3 right-3 text-[10px] font-bold bg-gray-900 text-white px-2.5 py-1 rounded-full">
            −{discount}%
          </span>
        )}
      </div>
      <div className="mt-3">
        {product.brand && (
          <p className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--shop-muted)] mb-0.5">
            {product.brand}
          </p>
        )}
        <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-1 leading-snug">
          {product.title}
        </h3>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-mono-price text-sm font-bold text-gray-900 dark:text-gray-100">
            {fmt(displayPrice)}
          </span>
          {hasDiscount && (
            <span className="font-mono-price text-xs text-[color:var(--shop-muted)] line-through">
              {fmt(displayCompare!)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

interface RecommendedProductsProps {
  currentProduct: Product;
}

export function RecommendedProducts({ currentProduct }: RecommendedProductsProps) {
  const { data: products, isLoading } = useProducts();

  const recommendations = useMemo(() => {
    if (!products) return [];

    const currentCatIds = new Set((currentProduct.categories ?? []).map((c) => c.id));
    const currentBrand = currentProduct.brand?.toLowerCase().trim();

    // Filter out current product and inactive products
    const candidates = products.filter(
      (p) => p.id !== currentProduct.id && p.isActive !== false
    );

    // Score candidates based on category match, brand match, and featured status
    const scored = candidates.map((p) => {
      let score = 0;
      const sharesCategory = p.categories?.some((c) => currentCatIds.has(c.id));
      if (sharesCategory) score += 3;

      if (currentBrand && p.brand?.toLowerCase().trim() === currentBrand) {
        score += 2;
      }

      if (p.isFeatured) {
        score += 1;
      }

      return { product: p, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 4).map((s) => s.product);
  }, [products, currentProduct]);

  if (isLoading) {
    return (
      <section className="border-t border-[color:var(--shop-border)] py-16">
        <div className="mb-8">
          <div className="h-3 bg-[color:var(--shop-overlay)] rounded w-24 mb-2 animate-pulse" />
          <div className="h-8 bg-[color:var(--shop-overlay)] rounded w-64 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="rounded-xl bg-[color:var(--shop-overlay)] aspect-[3/4]" />
              <div className="mt-3 space-y-2">
                <div className="h-3 bg-[color:var(--shop-overlay)] rounded w-4/5" />
                <div className="h-4 bg-[color:var(--shop-overlay)] rounded w-2/5" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[color:var(--shop-border)] py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[0.22em] uppercase text-[color:var(--shop-muted)] mb-2">
            You May Also Like
          </p>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold text-gray-900 dark:text-gray-50 leading-tight">
            Recommended Products
          </h2>
        </div>
        <Link
          href="/products"
          className="text-xs tracking-[0.14em] uppercase font-semibold text-[color:var(--shop-muted)] hover:text-[color:var(--color-primary-600)] transition-colors border-b border-transparent hover:border-[color:var(--color-primary-600)] pb-0.5"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
        {recommendations.map((p) => (
          <RecommendedProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
