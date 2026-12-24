import { expect, it } from "vitest";
import {
  clampWidth,
  compareWidth,
  sortByWidth,
  WIDTH_RANGE,
} from "@/lib/commerce";
import { TOLERANCE } from "@/lib/commerce/frame-fit";

it("says how much wider or narrower the sunglasses are", () => {
  const fit = { basis: "frame", width: 142 } as const;
  expect(compareWidth(142, fit)).toEqual({
    gap: 0,
    fits: true,
    label: "폭이 같아요",
  });
  expect(compareWidth(146, fit)).toMatchObject({
    gap: 4,
    label: "4mm 넓어요",
  });
  expect(compareWidth(132, fit)).toMatchObject({
    gap: -10,
    fits: false,
    label: "10mm 좁아요",
  });
});

it.each(["frame", "face"] as const)(
  "accepts exactly the agreed difference for %s width",
  (basis) => {
    const [narrow, wide] = TOLERANCE[basis];
    const fits = (gap: number) =>
      compareWidth(140 + gap, { basis, width: 140 }).fits;
    expect([narrow, wide].map(fits)).toEqual([true, true]);
    expect([narrow - 1, wide + 1].map(fits)).toEqual([false, false]);
  },
);

it("puts matching sunglasses first and then the closest ones", () => {
  const widths = [160, 138, 146, 139, 125];
  const sorted = (basis: "frame" | "face") =>
    sortByWidth(
      widths.map((frameWidth) => ({ frameWidth })),
      { basis, width: 140 },
    ).map(({ frameWidth }) => frameWidth);
  expect(sorted("frame")).toEqual([139, 138, 146, 125, 160]);
  // 얼굴 폭으로 고르면 6mm 넓은 것까지 맞는다고 본다.
  expect(sorted("face")).toEqual([139, 138, 146, 125, 160]);
});

it("keeps typed widths inside the ruler", () => {
  expect(clampWidth(20)).toBe(WIDTH_RANGE.min);
  expect(clampWidth(999)).toBe(WIDTH_RANGE.max);
  expect(clampWidth(Number.NaN)).toBe(WIDTH_RANGE.start);
  expect(clampWidth(141.6)).toBe(142);
});
