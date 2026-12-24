/** 고를 때 견주는 폭(mm). 화면의 눈금도 이 범위로 그린다. */
export const WIDTH_RANGE = { min: 120, max: 160, start: 142 } as const;

/** 지금 쓰는 안경의 폭으로 고르는지, 얼굴 폭으로 고르는지. */
export type WidthBasis = "frame" | "face";
export type WidthFit = {
  basis: WidthBasis;
  width: number;
  /** 손님이 직접 고른 값인지. 고르기 전에는 상세에서 견주지 않는다. */
  chosen: boolean;
};

/**
 * 맞는다고 보는 차이(mm). [좁은 쪽, 넓은 쪽]. 얼굴 폭으로 고를 때는 넓은 쪽을 더 받아 준다.
 * 가게에서 권하는 기준이 있으면 여기만 바꾼다.
 */
export const TOLERANCE: Record<WidthBasis, readonly [number, number]> = {
  frame: [-3, 3],
  face: [-2, 6],
};

export const clampWidth = (width: number) =>
  Math.min(
    WIDTH_RANGE.max,
    Math.max(WIDTH_RANGE.min, Math.round(width) || WIDTH_RANGE.start),
  );

/** 선글라스 폭에서 고른 폭을 뺀 값과 그 말. */
export function compareWidth(
  frameWidth: number,
  { basis, width }: Pick<WidthFit, "basis" | "width">,
) {
  const gap = Math.round(frameWidth - width);
  const [narrow, wide] = TOLERANCE[basis];
  return {
    gap,
    fits: gap >= narrow && gap <= wide,
    label:
      gap === 0
        ? "폭이 같아요"
        : `${Math.abs(gap)}mm ${gap > 0 ? "넓어요" : "좁아요"}`,
  };
}

/** 맞는 것을 앞에, 그 안에서는 폭이 가까운 것을 앞에 둔다. */
export function sortByWidth<T extends { frameWidth: number }>(
  items: T[],
  fit: Pick<WidthFit, "basis" | "width">,
) {
  return items
    .map((item) => ({ ...item, ...compareWidth(item.frameWidth, fit) }))
    .toSorted(
      (a, b) =>
        Number(b.fits) - Number(a.fits) || Math.abs(a.gap) - Math.abs(b.gap),
    );
}
