"use client";
import Link from "next/link";
import { compareWidth } from "@/lib/commerce";
import { storefrontText as text } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";

/** 폭으로 고르기에서 넣은 폭과 이 선글라스를 견준 한 줄. 아직 넣지 않았으면 넣으러 가는 링크만 둔다. */
export function MyWidth({ frameWidth }: { frameWidth: number }) {
  const fit = useCatalog((s) => s.fit);
  return (
    <p className="md-my-width">
      {fit.chosen && (
        <span>
          {fit.basis === "face" ? text.widthFace : text.widthFrame} {fit.width}
          mm 기준 · {compareWidth(frameWidth, fit).label}
        </span>
      )}
      <Link href="/width" className="md-link">
        {fit.chosen ? text.widthChange : text.width}
      </Link>
    </p>
  );
}
