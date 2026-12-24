"use client";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import type { ProductDetail } from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";

type Frame = NonNullable<ProductDetail["frame"]>;
const SIZES = [
  ["width", "전체 폭 (mm)", 80, 200],
  ["lensWidth", "렌즈 폭 (mm)", 10, 200],
  ["lensHeight", "렌즈 높이 (mm)", 10, 100],
  ["bridge", "코 다리 (mm)", 0, 40],
  ["temple", "안경다리 (mm)", 80, 200],
  ["span", "사진 속 너비 (%)", 10, 100],
] as const;

/** 선글라스 치수. 첫 사진 위의 세로선을 선글라스 양 끝에 맞추면 다른 선글라스와 실제 비율로 놓인다. */
export function FrameEditor({
  frame,
  photo,
  onChange,
}: {
  frame: Frame | null;
  photo: ImageAsset | undefined;
  onChange(frame: Frame | null): void;
}) {
  if (!frame)
    return (
      <div className="space-y-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() =>
            onChange({
              width: 142,
              lensWidth: 52,
              lensHeight: 42,
              bridge: 18,
              temple: 145,
              span: 80,
            })
          }
        >
          치수 넣기
        </Button>
        <p className="text-body-sm text-muted-foreground">
          치수를 넣으면 폭으로 고르기에 나옵니다.
        </p>
      </div>
    );
  return (
    <div className="grid gap-5 sm:grid-cols-[260px_1fr]">
      {photo ? (
        <div className="relative self-start overflow-hidden">
          <img
            src={photo.url}
            width={photo.width}
            height={photo.height}
            alt="첫 사진"
            className="h-auto w-full"
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-x border-primary"
            style={{ width: `${frame.span}%` }}
          />
        </div>
      ) : (
        <p className="text-body-sm text-muted-foreground">
          앞모습을 첫 번째 상품 사진으로 올려 주세요.
        </p>
      )}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {SIZES.map(([key, label, min, max]) => (
            <TextField key={key} label={label}>
              <Input
                type="number"
                step={0.1}
                min={min}
                max={max}
                value={frame[key]}
                onChange={(event) =>
                  onChange({ ...frame, [key]: Number(event.target.value) })
                }
                required
              />
            </TextField>
          ))}
        </div>
        <p className="text-body-sm text-muted-foreground">
          사진 위 세로선이 선글라스 양 끝에 닿게 사진 속 너비를 맞추세요.
          선글라스는 사진 가운데에 있어야 합니다.
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onChange(null)}
        >
          치수 빼기
        </Button>
      </div>
    </div>
  );
}
