"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/lib/components/ui/button";
import { shopInfo } from "@/lib/shop-info";
import { storefrontText as text } from "@/lib/ui-text";
import type { StorefrontView } from "@/lib/storefront";

type Banner = StorefrontView["banners"][number];
const nameOf = (banner: Banner) =>
  banner.title || banner.product?.name || banner.alt;

/**
 * 흰 벽 앞의 정면 얼굴. 넘겨도 눈높이와 벽의 그림자 글씨는 그대로 있고 사람과 선글라스만 바뀐다.
 * 눈높이의 가는 선 양끝에 폭과 이름, 가격이 붙는다. 손대지 않으면 아래 선이 다 찰 때마다 다음 사람으로 넘어간다
 * (움직임을 줄인 기기에서는 넘어가지 않는다).
 */
export function BannerRail({ banners }: { banners: Banner[] }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [moved, setMoved] = useState(false);
  const [seen, setSeen] = useState(false);
  const current = Math.min(index, banners.length - 1);

  const active = banners[current];
  // 나머지 얼굴은 첫 화면을 그린 뒤에 받는다.
  useEffect(() => setSeen(true), []);

  const show = (next: number) => {
    setMoved(true);
    setIndex((next + banners.length) % banners.length);
  };
  const choose = (next: number) => {
    setAuto(false);
    show(next);
  };
  return (
    <section
      aria-label={text.banners}
      className="md-hero"
      data-auto={auto || undefined}
      data-moved={moved || undefined}
      onTouchStart={({ touches }) => {
        start.current = { x: touches[0].clientX, y: touches[0].clientY };
      }}
      onTouchEnd={({ changedTouches }) => {
        if (!start.current || banners.length < 2) return;
        const x = changedTouches[0].clientX - start.current.x;
        const y = changedTouches[0].clientY - start.current.y;
        if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5)
          choose(current + (x < 0 ? 1 : -1));
      }}
    >
      {banners.map((banner, i) => (
        <Slide
          key={banner.image.url + i}
          banner={banner}
          current={i === current}
          load={i === 0 || seen}
          first={i === 0}
        />
      ))}
      <p className="md-shadow" aria-hidden="true">
        {shopInfo.wordmark}
      </p>
      {banners.length > 1 && (
        <div className="md-pager">
          {banners.map((banner, i) => (
            <Button
              key={banner.image.url + i}
              variant="plain"
              size="none"
              aria-pressed={i === current}
              onClick={() => choose(i)}
            >
              {nameOf(banner)}
              <i aria-hidden="true" onAnimationEnd={() => show(i + 1)} />
            </Button>
          ))}
        </div>
      )}
      {active?.measure && active.product?.detail.frame && (
        <Link
          href="/width"
          className="md-find-width md-link"
          style={{ top: `${active.measure.y}%` }}
        >
          {text.widthLead} <span aria-hidden="true">→</span>
        </Link>
      )}
    </section>
  );
}

function Slide({
  banner,
  current,
  load,
  first,
}: {
  banner: Banner;
  current: boolean;
  load: boolean;
  first: boolean;
}) {
  const { image, mobileImage, measure, product } = banner;
  const width = product?.detail.frame?.width;
  return (
    <Link
      href={banner.href}
      className="md-slide"
      data-current={current || undefined}
      aria-label={nameOf(banner)}
      aria-hidden={current ? undefined : true}
      tabIndex={current ? undefined : -1}
      style={
        measure &&
        ({
          "--y": `${measure.y}%`,
          "--half": measure.span / 200,
          "--my": `${measure.mobileY}%`,
          "--mhalf": measure.mobileSpan / 200,
        } as CSSProperties)
      }
    >
      {load && (
        <picture>
          {mobileImage && (
            <source
              media="(max-width: 560px)"
              srcSet={mobileImage.url}
              width={mobileImage.width}
              height={mobileImage.height}
            />
          )}
          <img
            src={image.url}
            width={image.width}
            height={image.height}
            alt={banner.alt}
            fetchPriority={first ? "high" : "low"}
          />
        </picture>
      )}
      <span className="md-callout" data-measured={measure ? true : undefined}>
        {measure && width && (
          <span className="md-callout-width">
            {width}
            <small>mm</small>
          </span>
        )}
        <span className="md-callout-name">
          <b>{nameOf(banner)}</b>
          <span>{product?.priceLabel ?? banner.text}</span>
        </span>
      </span>
    </Link>
  );
}
