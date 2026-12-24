"use client";
import type { CSSProperties } from "react";
import type { ProductDetail } from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";

/** 한 칸에 담는 실제 너비(mm). 모든 칸이 같아 선글라스끼리 크기를 바로 견줄 수 있다. */
const VIEW = 180;

/** 앞모습을 실제 비율로 놓고, 고른 폭의 양 끝에 가는 세로선을 세운다. */
export function FrameScale({
  image,
  frame,
  width,
  alt = "",
}: {
  image: ImageAsset;
  frame: NonNullable<ProductDetail["frame"]>;
  /** 견줄 폭(mm). */
  width: number;
  alt?: string;
}) {
  return (
    <span
      className="md-photo md-scale"
      style={{ "--guide": `${(width / VIEW) * 100}%` } as CSSProperties}
    >
      <img
        src={image.thumb ?? image.url}
        srcSet={
          image.thumb
            ? `${image.thumb} 560w, ${image.url} ${image.width}w`
            : undefined
        }
        sizes="(max-width: 768px) 100vw, 33vw"
        width={image.width}
        height={image.height}
        alt={alt}
        loading="lazy"
        style={{ width: `${(frame.width / frame.span / VIEW) * 10000}%` }}
      />
    </span>
  );
}
