"use client";
import Link from "next/link";
import { sortByWidth, type ProductView } from "@/lib/commerce";
import { useCatalog } from "@/services/app/state/catalog";
import { storefrontText as text } from "@/lib/ui-text";
import { FrameScale } from "./frame-scale";

/** 고른 폭에 가까운 순서로 선글라스를 실제 비율로 세운다. 세로선이 고른 폭이다. */
export function WidthResults({
  products,
  limit,
}: {
  products: ProductView[];
  limit?: number;
}) {
  const fit = useCatalog((s) => s.fit);
  const sorted = sortByWidth(
    products.flatMap((product) => {
      const { frame } = product.detail;
      const image = product.images[0];
      return frame && image
        ? [{ product, frame, image, frameWidth: frame.width }]
        : [];
    }),
    fit,
  );
  const count = sorted.filter(({ fits }) => fits).length;
  return (
    <>
      <p className="md-width-count" role="status">
        {fit.basis === "face" ? text.widthFace : text.widthFrame} {fit.width}mm
        기준 · {count ? `폭이 비슷한 상품 ${count}개` : "폭 차이가 작은 순"}
      </p>
      <ul className="md-width-list">
        {sorted
          .slice(0, limit)
          .map(({ product, frame, image, fits, label }) => (
            <li key={product.id} data-fits={fits}>
              <Link href={`/products/${product.id}`}>
                <FrameScale image={image} frame={frame} width={fit.width} />
                <span className="md-width-name">
                  <b>{product.name}</b>
                  <span>{frame.width}mm</span>
                  <span>{product.priceLabel}</span>
                </span>
                <small>{label}</small>
              </Link>
            </li>
          ))}
      </ul>
    </>
  );
}
