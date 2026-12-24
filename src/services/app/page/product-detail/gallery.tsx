"use client";
import { useState } from "react";
import type { ProductView } from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";

/**
 * 앞모습을 크게 두고 폭을 눈금으로 적는다. 그 아래로 옆모습과 착용 사진이 이어진다.
 * 휴대폰에서는 옆으로 넘기며 몇 번째인지 보여 준다. 사진마다 비율이 달라 상품 사진은 흰 바탕 가운데에 놓는다.
 */
export function Gallery({
  name,
  images,
  frame,
}: {
  name: string;
  images: ImageAsset[];
  frame: ProductView["detail"]["frame"];
}) {
  const [index, setIndex] = useState(0);
  return (
    <div className="md-gallery">
      <div
        className="shop-gallery"
        onScroll={({ currentTarget: rail }) =>
          setIndex(Math.round(rail.scrollLeft / rail.clientWidth))
        }
      >
        {images.map((image, i) => (
          <figure
            key={image.url}
            className="md-photo"
            data-tall={image.height > image.width || undefined}
          >
            <img
              src={image.url}
              width={image.width}
              height={image.height}
              alt={`${name} ${i + 1}`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            {i === 0 && frame && (
              <figcaption style={{ width: `${frame.span}%` }}>
                <span>
                  {frame.width}
                  <small>mm</small>
                </span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {images.length > 1 && (
        <p aria-hidden="true">
          {index + 1} / {images.length}
        </p>
      )}
    </div>
  );
}
