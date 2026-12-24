"use client";
import Link from "next/link";
import { useState } from "react";
import { LensView, type Lens } from "@/services/app/_components/lens-view";
import { useCatalog } from "@/services/app/state/catalog";
import { NEW_ARRIVALS } from "./new-arrivals";

/** 홈의 렌즈 색 보기. 파는 선글라스에 있는 색만 나오고, 고른 색으로 나온 선글라스를 옆에 둔다. */
export function HomeLens() {
  const { list, home } = useCatalog((s) => ({
    list: s.list.suspend(NEW_ARRIVALS).data.items,
    home: s.home.suspend().data,
  }));
  const [chosen, setChosen] = useState<string>();
  const lenses = new Map<string, Lens>();
  for (const { detail } of list)
    if (detail.frame)
      for (const { value, color } of detail.swatches)
        if (color && !lenses.has(value)) lenses.set(value, { value, color });
  const all = [...lenses.values()];
  const lens = lenses.get(chosen ?? "") ?? all[0];
  if (!home?.views.length || !lens) return null;
  const matches = list
    .flatMap(({ id, name, images, detail }) => {
      const swatch = detail.swatches.find(({ value }) => value === lens.value);
      if (!swatch) return [];
      const image = images.find(({ url }) => url === swatch.image) ?? images[0];
      return image ? [{ id, name, image }] : [];
    })
    .slice(0, 5);
  return (
    <LensView views={home.views} lenses={all} lens={lens} onLens={setChosen}>
      <ul className="md-lens-matches">
        {matches.map(({ id, name, image }) => (
          <li key={id}>
            <Link href={`/products/${id}`} aria-label={name}>
              <span className="md-photo">
                <img src={image.thumb ?? image.url} alt="" loading="lazy" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </LensView>
  );
}
