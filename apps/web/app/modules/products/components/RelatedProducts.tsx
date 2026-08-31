"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useProducts, type Product } from "@react-shop/sdk";
import { formatPrice } from "@/lib/format";

const fmt = (n: number) => formatPrice(n, { minimumFractionDigits: 0 });

interface RelatedProductsProps {
  currentProduct: Product;
}

export function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  const { data: allProducts, isLoading } = useProducts();

  const relatedProducts = useMemo(() => {
    if (!allProducts) return [];

    const otherProducts = allProducts.filter(
      (p) => p.id !== currentProduct.id && p.isActive !== false
    );

    const currentCatIds = new Set((currentProduct.categories ?? []).map((c) => c.id));
    const currentTagIds = new Set((currentProduct.tags ?? []).map((t) => t.id));

    const matchingCategoryOrTag: Product[] = [];
    const otherFeatured: Product[] = [];
    const remaining: Product[] = [];

    for (const p of otherProducts) {
      const sharesCategory = p.categories?.some((c) => currentCatIds.has(c.id));
      const sharesTag = p.tags?.some((t) => currentTagIds.has(t.id));

      if (sharesCategory || sharesTag) {
        matchingCategoryOrTag.push(p);
      } else if (p.isFeatured) {
        otherFeatured.push(p);
      } else {
        remaining.push(p);
      }
    }

    const combined = [...matchingCategoryOrTag, ...otherFeatured, ...remaining];
    return combined.slice(0, 4);
  }, [allProducts, currentProduct]);

  if (isLoading) {
    return (
      <div>
        <div className="mb-8">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[color:var(--shop-muted)] mb-2">
            You might also like
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 dark:text-gray-50">
            Related Products
          </h2>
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
      </div>
    );
  }

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[color:var(--shop-muted)] mb-2">
          You might also like
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 dark:text-gray-50">
          Related Products
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
        {relatedProducts.map((p) => {
          const hasDiscount = p.comparePrice && p.comparePrice > p.price;
          const discount = hasDiscount
            ? Math.round(((p.comparePrice! - p.price) / p.comparePrice!) * 100)
            : 0;

          return (
            <Link key={p.id} href={`/products/${p.id}`} className="group block shop-card">
              <div className="relative overflow-hidden rounded-xl bg-[color:var(--shop-overlay)] aspect-[3/4]">
                <img
                  src={p.images?.[0]?.url ?? "/placeholder-product.jpg"}
                  alt={p.title}
                  className="shop-card-img w-full h-full object-cover"
                />
                {p.isFeatured && (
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
                {p.brand && (
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--shop-muted)] mb-0.5">
                    {p.brand}
                  </p>
                )}
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-1 leading-snug">
                  {p.title}
                </h3>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-mono-price text-sm font-bold text-gray-900 dark:text-gray-100">
                    {fmt(p.price)}
                  </span>
                  {hasDiscount && (
                    <span className="font-mono-price text-xs text-[color:var(--shop-muted)] line-through">
                      {fmt(p.comparePrice!)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
