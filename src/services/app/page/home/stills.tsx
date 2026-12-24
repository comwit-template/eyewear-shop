"use client";
import Link from "next/link";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";

/** 한낮의 정물. 사진만 이어 놓고 이름은 아래에 작게 둔다. */
export function Stills({ closeups }: { closeups: StorefrontView["closeups"] }) {
  if (!closeups.length) return null;
  return (
    <section className="md-section md-stills" aria-label={text.closeups}>
      {closeups.map(({ image, title, href }, index) => (
        <Link key={image.url + index} href={href}>
          <img
            src={image.url}
            width={image.width}
            height={image.height}
            alt=""
            loading="lazy"
          />
          <span>{title}</span>
        </Link>
      ))}
    </section>
  );
}
