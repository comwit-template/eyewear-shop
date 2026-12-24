"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { storefrontText as text } from "@/lib/ui-text";
import { ProductCard } from "@/services/app/_components/product-card";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";
import { BannerRail } from "./banner-rail";
import { Stills } from "./stills";
import { WornRow } from "./worn-row";

export function HomeContent({
  newArrivals,
  width,
  lens,
}: {
  newArrivals: ReactNode;
  width?: ReactNode;
  lens?: ReactNode;
}) {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const { visit } = home;
  return (
    <main className="shop-home">
      {home.banners.length > 0 && <BannerRail banners={home.banners} />}
      {home.categories.length > 0 && (
        <nav aria-label="상품 카테고리" className="shop-categories">
          <Link href="/products">{text.allProducts}</Link>
          {home.categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              {category.name}
            </Link>
          ))}
        </nav>
      )}
      {newArrivals}
      {width}
      {lens}
      <WornRow looks={home.looks} />
      {home.collections.map((collection, index) => (
        <section key={collection.title + index} className="md-section">
          <h2>{collection.title}</h2>
          <ul className="shop-product-grid">
            {collection.image && (
              <li className="shop-section-photo">
                <img
                  src={collection.image.url}
                  width={collection.image.width}
                  height={collection.image.height}
                  alt=""
                  loading="lazy"
                />
              </li>
            )}
            {collection.products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Stills closeups={home.closeups} />
      {visit && (
        <section className="md-section md-store" aria-label={text.visit}>
          {visit.image && (
            <img
              src={visit.image.url}
              width={visit.image.width}
              height={visit.image.height}
              alt="매장"
              loading="lazy"
            />
          )}
          <div>
            <h2>{visit.title}</h2>
            <p>
              {visit.address}
              <br />
              {visit.hours}
            </p>
            <Link href="/visit" className="md-link">
              {text.visitBook}
            </Link>
          </div>
        </section>
      )}
      <ShopFooter />
    </main>
  );
}
