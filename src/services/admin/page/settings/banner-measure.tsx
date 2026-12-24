"use client";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import type { ImageAsset } from "@/lib/image";
import type { StorefrontInput } from "@/lib/storefront";

type Banner = StorefrontInput["banners"][number];
type Measure = NonNullable<Banner["measure"]>;

function Preview({
  image,
  y,
  span,
  alt,
}: {
  image: ImageAsset;
  y: number;
  span: number;
  alt: string;
}) {
  return (
    <div className="relative h-44 w-fit overflow-hidden">
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={alt}
        className="h-full w-auto max-w-none"
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 h-4 -translate-x-1/2 -translate-y-1/2 border-x-2 border-primary"
        style={{ top: `${y}%`, width: `${span}%` }}
      />
    </div>
  );
}

/** 배너 사진에서 선글라스가 있는 자리. 눈높이의 가는 선이 이 자리 앞에서 멈춘다. */
export function BannerMeasure({
  banner,
  onChange,
}: {
  banner: Banner;
  onChange(measure: Measure | undefined): void;
}) {
  const { measure, image, mobileImage } = banner;
  if (!measure)
    return (
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          onChange({ y: 45, span: 22, mobileY: 46, mobileSpan: 58 })
        }
      >
        눈높이 선 긋기
      </Button>
    );
  const field = (key: keyof Measure, label: string) => (
    <TextField label={label}>
      <Input
        type="number"
        step={0.1}
        min={0}
        max={100}
        value={measure[key]}
        onChange={(event) =>
          onChange({ ...measure, [key]: Number(event.target.value) })
        }
      />
    </TextField>
  );
  return (
    <div className="space-y-3">
      <p className="text-body-sm text-muted-foreground">
        사진 위 두 세로선을 선글라스 양 끝에, 높이를 눈높이에 맞추세요.
        선글라스는 사진 가운데에 있어야 합니다.
      </p>
      <Preview image={image} y={measure.y} span={measure.span} alt="PC 사진" />
      <div className="grid grid-cols-2 gap-3">
        {field("y", "PC 눈높이 (%)")}
        {field("span", "PC 선글라스 너비 (%)")}
      </div>
      {mobileImage && (
        <>
          <Preview
            image={mobileImage}
            y={measure.mobileY}
            span={measure.mobileSpan}
            alt="휴대폰 사진"
          />
          <div className="grid grid-cols-2 gap-3">
            {field("mobileY", "휴대폰 눈높이 (%)")}
            {field("mobileSpan", "휴대폰 선글라스 너비 (%)")}
          </div>
        </>
      )}
      <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>
        눈높이 선 빼기
      </Button>
    </div>
  );
}
