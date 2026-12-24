"use client";
import Link from "next/link";
import { storefrontText as text } from "@/lib/ui-text";
import { WidthResults } from "@/services/app/_components/width-results";
import { WidthRuler } from "@/services/app/_components/width-ruler";
import { useCatalog } from "@/services/app/state/catalog";
import { NEW_ARRIVALS } from "./new-arrivals";

/** 홈의 폭으로 고르기. 새 상품 목록과 같은 조회를 써서 한 번만 받는다. */
export function HomeWidth() {
  const items = useCatalog((s) => s.list.suspend(NEW_ARRIVALS)).data.items;
  if (!items.some(({ detail }) => detail.frame)) return null;
  return (
    <section className="md-width" aria-label={text.width}>
      <h2>{text.widthLead}</h2>
      <WidthRuler />
      <WidthResults products={items} limit={3} />
      <Link href="/width" className="md-link">
        {text.widthAll}
      </Link>
    </section>
  );
}
