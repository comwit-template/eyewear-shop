"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { storefrontText as text } from "@/lib/ui-text";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { WidthResults } from "@/services/app/_components/width-results";
import { WidthRuler } from "@/services/app/_components/width-ruler";
import { ProductListSkeleton } from "@/services/app/page/products/skeleton";
import { useCatalog } from "@/services/app/state/catalog";

// 폭을 적은 선글라스만 견줄 수 있다. 한 번에 100개까지 본다.
const ALL = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

/** 폭을 먼저 넣고, 그 폭에 가까운 선글라스를 찾는다. */
export default function Width() {
  return (
    <AppScreen>
      <main className="md-page md-width-page">
        <h1 className="shop-page-title">{text.widthLead}</h1>
        <WidthRuler />
        <Suspense fallback={<ProductListSkeleton />}>
          <Results />
        </Suspense>
        <ShopFooter />
      </main>
    </AppScreen>
  );
}

function Results() {
  const list = useCatalog((s) => s.list.suspend(ALL));
  if (list.isError) return <p role="alert">{list.error}</p>;
  if (!list.data.items.some(({ detail }) => detail.frame))
    return <EmptyState title={text.empty} />;
  return <WidthResults products={list.data.items} />;
}
