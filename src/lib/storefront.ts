import { z } from "zod";
import type { ImageAsset } from "@/lib/image";
import {
  imageSchema,
  entityId,
  type ProductView,
  type CategoryView,
} from "@/lib/commerce";
import { visitSettingsSchema } from "@/lib/visit";
const percent = z.number().min(0).max(100);
// Keep links inside this shop; reject protocol-relative and script URLs.
export const storefrontHref = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) => /^\/(?!\/)/.test(value) && !/[\\\u0000-\u0020]/.test(value),
    "쇼핑몰 내부 주소를 입력해주세요.",
  );
export const storefrontSchema = z.object({
  banners: z
    .array(
      z.object({
        image: imageSchema,
        /** 휴대폰에서 보일 세로 사진. 비우면 `image` 를 잘라 쓴다. */
        mobileImage: imageSchema.optional(),
        alt: z.string().trim().min(1).max(160),
        href: storefrontHref,
        enabled: z.boolean(),
        /** 사진 위에 얹는 문구. 제목을 비우면 사진만 나온다(글자가 들어간 사진). */
        title: z.string().trim().max(60).optional(),
        text: z.string().trim().max(120).optional(),
        /**
         * 사진 속 선글라스의 자리(%). 눈높이에 가는 선을 긋고 이름, 가격, 폭을 잇는다. 선글라스는 사진 가운데에 있어야 한다.
         * `y` 는 눈높이, `span` 은 선글라스 너비다. 비우면 선을 긋지 않고 이름을 아래에 적는다.
         */
        measure: z
          .object({
            y: percent,
            span: percent,
            mobileY: percent,
            mobileSpan: percent,
          })
          .optional(),
      }),
    )
    .max(12)
    .default([]),
  /** 렌즈 색으로 물들여 보는 풍경. */
  views: z
    .array(
      z.object({ image: imageSchema, title: z.string().trim().min(1).max(20) }),
    )
    .max(4)
    .default([]),
  /** 그림자가 있는 정물 사진. 누르면 그 상품으로 간다. */
  closeups: z
    .array(
      z.object({
        image: imageSchema,
        title: z.string().trim().min(1).max(40),
        href: storefrontHref,
      }),
    )
    .max(12)
    .default([]),
  /** 착용. 쓴 모습 사진과 그 사진 속 상품. */
  looks: z
    .array(
      z.object({
        image: imageSchema,
        title: z.string().trim().min(1).max(40),
        productIds: z.array(entityId).max(8),
      }),
    )
    .max(24)
    .default([]),
  collections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        productIds: z.array(entityId).max(24),
        /** 상품과 함께 놓는 큰 사진. 비우면 상품만 나온다. */
        image: imageSchema.optional(),
      }),
    )
    .max(24)
    .default([]),
  /** 매장 안내와 방문 예약. 비우면 매장 메뉴에 안내만 나온다. */
  visit: visitSettingsSchema.nullable().default(null),
});
export type StorefrontInput = z.infer<typeof storefrontSchema>;
export type StorefrontView = {
  name: string;
  /** 상품 주소로 이어지는 배너는 그 상품을 함께 준다. 이름과 가격이 관리자에서 고친 값을 따라간다. */
  banners: (StorefrontInput["banners"][number] & { product?: ProductView })[];
  views: StorefrontInput["views"];
  closeups: StorefrontInput["closeups"];
  looks: { image: ImageAsset; title: string; products: ProductView[] }[];
  collections: {
    title: string;
    image?: ImageAsset;
    products: ProductView[];
  }[];
  categories: CategoryView[];
  visit: StorefrontInput["visit"];
};
export const emptyStorefront = (): StorefrontInput => ({
  banners: [],
  views: [],
  closeups: [],
  looks: [],
  collections: [],
  visit: null,
});
/** `/products/아이디` 로 이어지는 주소에서 상품 아이디를 꺼낸다. */
export const linkedProduct = (href: string) =>
  /^\/products\/([^/?#]+)$/.exec(href)?.[1];
