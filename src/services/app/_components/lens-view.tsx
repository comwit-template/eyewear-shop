"use client";
import { useState, type CSSProperties } from "react";
import { Button } from "@/lib/components/ui/button";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";

export type Lens = { value: string; color: string };

/** 풍경 사진 위에 렌즈 둘을 놓고 그 안쪽만 또렷하게, 고른 렌즈 색으로 물들인다. 색의 느낌만 보여 주고 성능은 말하지 않는다. */
export function LensView({
  views,
  lenses,
  lens,
  onLens,
  children,
}: {
  views: StorefrontView["views"];
  lenses: Lens[];
  lens: Lens;
  onLens(value: string): void;
  children?: React.ReactNode;
}) {
  const [place, setPlace] = useState(0);
  const view = views[Math.min(place, views.length - 1)];
  if (!view) return null;
  return (
    <section className="md-lens" aria-label={text.lensView}>
      <div className="md-lens-scene">
        <img
          src={view.image.url}
          width={view.image.width}
          height={view.image.height}
          alt={view.title}
          loading="lazy"
        />
        {["left", "right"].map((side) => (
          <span
            key={side}
            aria-hidden="true"
            data-side={side}
            style={{ "--lens": lens.color } as CSSProperties}
          >
            <img src={view.image.url} alt="" loading="lazy" />
          </span>
        ))}
      </div>
      <div className="md-lens-bar">
        <div role="group" aria-label={text.lensColors} className="md-lens-dots">
          {lenses.map(({ value, color }) => (
            <Button
              key={value}
              variant="plain"
              size="none"
              aria-pressed={value === lens.value}
              onClick={() => onLens(value)}
            >
              <i style={{ background: color }} />
              {value}
            </Button>
          ))}
        </div>
        {views.length > 1 && (
          <div className="md-lens-places" role="group" aria-label="풍경">
            {views.map(({ title }, i) => (
              <Button
                key={title}
                variant="plain"
                size="none"
                aria-pressed={i === place}
                onClick={() => setPlace(i)}
              >
                {title}
              </Button>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
