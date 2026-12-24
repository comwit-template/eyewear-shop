"use client";

import { ProductCardBones } from "@/services/app/_components/product-card";

/** 홈 첫 화면의 Suspense fallback. 얼굴이 들어올 흰 벽을 그대로 비워 둔다. */
export function HomeSkeleton() {
  return (
    <main className="shop-home" aria-busy="true">
      <div className="md-hero" />
    </main>
  );
}

/** 홈 상품 섹션의 Suspense fallback. NewArrivals 와 같은 격자·카드 크기. 순수 UI. */
export function NewArrivalsSkeleton() {
  return (
    <ul aria-busy="true" className="shop-product-grid">
      {Array.from({ length: 8 }, (_, index) => (
        <li key={index}>
          <ProductCardBones />
        </li>
      ))}
    </ul>
  );
}
