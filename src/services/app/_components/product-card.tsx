"use client";

import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { Skeleton } from "@/lib/components/ui/skeleton";

// 브라우저가 React 연결 전에 사진을 받으면 load 이벤트를 놓치므로 마운트 때도 확인한다.
function syncSideReady(image: HTMLImageElement | null) {
  if (image) {
    image.toggleAttribute("data-ready", image.complete && image.naturalWidth > 0);
  }
}

/**
 * 상품 카드(목록·홈 공용). 앞모습을 보여 주고, 마우스를 올리면 옆모습(두 번째 사진)으로 돌아간다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다 — 클릭 액션이 없다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({ product }: { product: ProductView }) {
  const [front, side] = product.images;
  const { frame, swatches } = product.detail;
  const soldOut = product.skus.every((sku) => sku.available < 1);
  return (
    <Link href={`/products/${product.id}`} className="md-card">
      <span className="md-photo">
        {front && (
          <img
            className="md-card-front"
            src={front.thumb ?? front.url}
            srcSet={
              front.thumb
                ? `${front.thumb} 560w, ${front.url} ${front.width}w`
                : undefined
            }
            sizes="(max-width: 768px) 50vw, 25vw"
            width={front.width}
            height={front.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        {side && (
          <img
            key={side.url}
            className="md-card-side"
            ref={syncSideReady}
            onLoad={(event) => syncSideReady(event.currentTarget)}
            onError={(event) => syncSideReady(event.currentTarget)}
            src={side.url}
            width={side.width}
            height={side.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        {soldOut && <em>품절</em>}
      </span>
      <span className="md-card-name">{product.name}</span>
      <span className="md-card-price">{product.priceLabel}</span>
      <span className="md-card-size">{frame && `${frame.width}mm`}</span>
      <span className="md-dots">
        {swatches.map(
          ({ value, color }) =>
            color && (
              <i
                key={value}
                role="img"
                aria-label={`${value} 렌즈`}
                style={{ background: color }}
              />
            ),
        )}
      </span>
    </Link>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden className="md-card">
      <Skeleton className="col-span-full aspect-[3/2] w-full rounded-none" />
      <Skeleton className="mt-3 h-5 w-20" />
      <Skeleton className="mt-3 h-5 w-16" />
    </div>
  );
}
