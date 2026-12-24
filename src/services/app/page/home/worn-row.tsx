"use client";
import Link from "next/link";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";

/** 쓴 모습. 눈높이를 맞춘 사진이 옆으로 이어진다. */
export function WornRow({ looks }: { looks: StorefrontView["looks"] }) {
  if (!looks.length) return null;
  return (
    <section className="md-section" aria-label={text.looks}>
      <ul className="md-worn">
        {looks.map(({ image, title, products }, index) => {
          const photo = (
            <>
              <img
                src={image.url}
                width={image.width}
                height={image.height}
                alt={`${title} 착용 모습`}
                loading="lazy"
              />
              <span>
                <b>{title}</b>
                {products[0]?.priceLabel}
              </span>
            </>
          );
          return (
            <li key={image.url + index}>
              {products[0] ? (
                <Link href={`/products/${products[0].id}`}>{photo}</Link>
              ) : (
                photo
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
