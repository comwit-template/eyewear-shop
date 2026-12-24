"use client";
import { useState, type ReactNode } from "react";
import type { ImageAsset } from "@/lib/image";
import type { StorefrontInput } from "@/lib/storefront";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { ImageField } from "@/services/admin/_components";
import { ProductPicker } from "./product-picker";

/** 사진과 이름이 있는 줄을 올리고, 고치고, 옮기고, 뺀다. 풍경, 정물, 착용이 함께 쓴다. */
function PhotoCards<T extends { image: ImageAsset; title: string }>({
  label,
  helperText,
  max,
  titleMax = 40,
  items,
  create,
  onChange,
  children,
}: {
  label: string;
  helperText: string;
  max: number;
  titleMax?: number;
  items: T[];
  create(image: ImageAsset): T;
  onChange(items: T[]): void;
  children?(
    item: T,
    index: number,
    update: (patch: Partial<T>) => void,
  ): ReactNode;
}) {
  const update = (index: number, patch: Partial<T>) =>
    onChange(
      items.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  const swap = (index: number, other: number) => {
    const next = [...items];
    [next[index], next[other]] = [next[other], next[index]];
    onChange(next);
  };
  return (
    <div className="space-y-5">
      {items.map((item, index) => (
        <section
          key={item.image.url + index}
          className="flex gap-4 border-b border-border pb-5"
        >
          <img
            src={item.image.thumb ?? item.image.url}
            width={item.image.width}
            height={item.image.height}
            alt=""
            className="h-36 w-28 object-cover"
          />
          <div className="flex-1 space-y-3">
            <TextField label={`${label} ${index + 1} 이름`} required>
              <Input
                value={item.title}
                maxLength={titleMax}
                onChange={(event) =>
                  update(index, { title: event.target.value } as Partial<T>)
                }
              />
            </TextField>
            {children?.(item, index, (patch) => update(index, patch))}
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={index === 0}
                onClick={() => swap(index, index - 1)}
              >
                위로
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={index === items.length - 1}
                onClick={() => swap(index, index + 1)}
              >
                아래로
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
              >
                삭제
              </Button>
            </div>
          </div>
        </section>
      ))}
      <ImageField
        label={`${label} 사진 추가`}
        helperText={helperText}
        disabled={items.length >= max}
        onImage={(image) => onChange([...items, create(image)])}
      />
    </div>
  );
}

type Draft = Pick<StorefrontInput, "views" | "closeups" | "looks">;

export function PhotoCardsEditor({
  draft,
  onChange,
}: {
  draft: Draft;
  onChange(patch: Partial<Draft>): void;
}) {
  const [picking, setPicking] = useState<number | null>(null);
  const look = picking === null ? undefined : draft.looks[picking];
  return (
    <>
      <section className="space-y-4">
        <h3 className="text-title-md">렌즈로 볼 풍경</h3>
        <PhotoCards
          label="풍경"
          helperText="가로 16:9 사진입니다. 홈과 상세에서 렌즈 색으로 물듭니다. 최대 4장입니다."
          max={4}
          titleMax={20}
          items={draft.views}
          create={(image) => ({ image, title: "" })}
          onChange={(views) => onChange({ views })}
        />
      </section>
      <section className="space-y-4">
        <h3 className="text-title-md">정물</h3>
        <PhotoCards
          label="정물"
          helperText="세로 4:5 사진입니다. 네 장이 한 줄입니다. 최대 12장입니다."
          max={12}
          items={draft.closeups}
          create={(image) => ({ image, title: "", href: "/products" })}
          onChange={(closeups) => onChange({ closeups })}
        >
          {(item, index, update) => (
            <TextField label={`정물 ${index + 1} 연결 주소`} required>
              <Input
                value={item.href}
                onChange={(event) => update({ href: event.target.value })}
              />
            </TextField>
          )}
        </PhotoCards>
      </section>
      <section className="space-y-4">
        <h3 className="text-title-md">착용</h3>
        <PhotoCards
          label="착용"
          helperText="쓴 모습을 세로 4:5로 올리세요. 홈에서 옆으로 이어집니다. 최대 24장입니다."
          max={24}
          items={draft.looks}
          create={(image) => ({ image, title: "", productIds: [] })}
          onChange={(looks) => onChange({ looks })}
        >
          {(item, index) => (
            <Button
              size="sm"
              aria-pressed={picking === index}
              onClick={() => setPicking(picking === index ? null : index)}
            >
              상품 {item.productIds.length}개 고르기
            </Button>
          )}
        </PhotoCards>
        {look && picking !== null && (
          <ProductPicker
            title={look.title || `착용 ${picking + 1}`}
            limit={8}
            selected={look.productIds}
            onChange={(productIds) =>
              onChange({
                looks: draft.looks.map((item, i) =>
                  i === picking ? { ...item, productIds } : item,
                ),
              })
            }
          />
        )}
      </section>
    </>
  );
}
