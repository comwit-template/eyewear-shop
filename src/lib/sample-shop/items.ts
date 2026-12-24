/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 두고 확장자까지 적는다. 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 */
type Option = { name: string; values: string[] };
export type SampleItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  /** 옵션마다 값을 모두 곱해 SKU 를 만든다. 비우면 옵션 없는 상품 하나다. */
  options?: Option[];
  /** 품절로 보일 옵션 조합. 값을 `/` 로 잇는다. */
  soldOut?: string[];
  /** 옵션 값에 붙이는 색과 사진. */
  swatches?: { value: string; color?: string; image?: string }[];
  scenes?: { image: string; title: string; text: string }[];
  facts?: [name: string, value: string][];
  table?: { title: string; columns: string[]; rows: string[][] };
  /** 치수(mm). `span` 은 앞모습 사진에서 선글라스가 차지하는 너비(%)다. */
  frame?: {
    width: number;
    lensWidth: number;
    lensHeight: number;
    bridge: number;
    temple: number;
    span: number;
  };
};

/** 견본 사진의 크기. 여기 없는 파일은 3:2 상품 사진(1080×720)으로 본다. */
export const pictureSize = (file: string): [width: number, height: number] =>
  /-(worn|tall)\./.test(file)
    ? [1080, 1350]
    : /-wide\./.test(file)
      ? [2240, 980]
      : /^still-/.test(file)
        ? [792, 990]
        : /^view-/.test(file)
          ? [1672, 940]
          : /^store\./.test(file)
            ? [1536, 1024]
            : [1080, 720];
/** 목록에서 쓰는 작은 사진이 `-s` 를 붙여 함께 있는 파일. */
export const hasThumb = (file: string) =>
  /^[a-z]+(-green|-smoke)?\.webp$/.test(file) && !/^store\./.test(file);

export const categories = [
  { id: "square", name: "각진 테", image: "noon.webp" },
  { id: "round", name: "둥근 테", image: "lido.webp" },
  { id: "metal", name: "금속 테", image: "meridian.webp" },
  { id: "bold", name: "크게 쓰는 테", image: "glare.webp" },
];

/** 렌즈 색. 상세와 홈의 견본 풍경을 이 색으로 물들인다. */
const LENS = {
  앰버: "#d58a34",
  브라운: "#a5714a",
  스모크: "#8b8b88",
  그린: "#7d9a80",
} as const;
type Lens = keyof typeof LENS;
const SUFFIX: Partial<Record<Lens, string>> = {
  그린: "green",
  스모크: "smoke",
};

/** 앞모습 사진은 모두 너비 180mm 를 담아 선글라스끼리 실제 비율로 놓인다. */
const PHOTO_WIDTH = 180;
/** 성능과 인증은 지어내지 않는다. 파는 사람이 확인한 값으로 바꾼다. */
const TO_CONFIRM = "판매자가 확인해서 적을 자리예요";

const sunglass = ({
  id,
  rim,
  lenses,
  size: [width, lensWidth, lensHeight, bridge, temple],
  ...item
}: Pick<
  SampleItem,
  "id" | "name" | "category" | "price" | "description" | "soldOut" | "scenes"
> & {
  rim: string;
  /** 첫 색이 기본 사진의 렌즈다. 나머지는 `{id}-green.webp` 처럼 색 사진이 따로 있다. */
  lenses: [Lens, ...Lens[]];
  size: [
    width: number,
    lensWidth: number,
    lensHeight: number,
    bridge: number,
    temple: number,
  ];
}): SampleItem => {
  const photo = (lens: Lens, index: number) =>
    index ? `${id}-${SUFFIX[lens]}.webp` : `${id}.webp`;
  return {
    ...item,
    id,
    images: [
      `${id}.webp`,
      `${id}-side.webp`,
      `${id}-worn.webp`,
      ...lenses.slice(1).map((lens) => `${id}-${SUFFIX[lens]}.webp`),
    ],
    options: [{ name: "렌즈", values: lenses }],
    swatches: lenses.map((lens, index) => ({
      value: lens,
      color: LENS[lens],
      image: photo(lens, index),
    })),
    frame: {
      width,
      lensWidth,
      lensHeight,
      bridge,
      temple,
      span: Math.round((width / PHOTO_WIDTH) * 1000) / 10,
    },
    table: {
      title: "치수",
      columns: ["전체 폭", "렌즈 폭", "렌즈 높이", "코 다리", "안경다리"],
      rows: [
        [width, lensWidth, lensHeight, bridge, temple].map((mm) => `${mm}mm`),
      ],
    },
    facts: [
      ["테", rim],
      ["렌즈", `${lenses.join(", ")} · 도수 없음`],
      ["자외선 차단율", TO_CONFIRM],
      ["안전기준 표시", TO_CONFIRM],
      ["원산지", TO_CONFIRM],
    ],
  };
};

export const items: SampleItem[] = [
  sunglass({
    id: "noon",
    name: "Noon",
    category: "square",
    price: 189000,
    description: "윗선을 곧게 그은 두꺼운 검정 테예요.",
    rim: "검정, 유광",
    lenses: ["앰버", "그린", "스모크"],
    size: [146, 56, 44, 18, 145],
  }),
  sunglass({
    id: "curb",
    name: "Curb",
    category: "square",
    price: 198000,
    description: "빛이 테를 지나가며 꿀색으로 번져요.",
    rim: "꿀색, 반투명",
    lenses: ["앰버"],
    size: [144, 50, 45, 20, 145],
  }),
  sunglass({
    id: "lido",
    name: "Lido",
    category: "round",
    price: 178000,
    description: "크고 동그란 렌즈에 가는 검정 테를 둘렀어요.",
    rim: "검정, 유광",
    lenses: ["앰버", "그린"],
    size: [140, 52, 52, 20, 145],
  }),
  sunglass({
    id: "glare",
    name: "Glare",
    category: "bold",
    price: 228000,
    description: "두 눈을 한 장으로 덮는 렌즈예요.",
    rim: "테 없음, 다리는 무광 검정",
    lenses: ["앰버", "스모크"],
    soldOut: ["스모크"],
    size: [152, 140, 50, 0, 140],
  }),
  sunglass({
    id: "awning",
    name: "Awning",
    category: "bold",
    price: 192000,
    description: "윗선은 반듯하고 아래는 반달처럼 둥글어요.",
    rim: "짙은 호피",
    lenses: ["브라운"],
    size: [150, 58, 42, 17, 145],
  }),
  sunglass({
    id: "sill",
    name: "Sill",
    category: "square",
    price: 168000,
    description: "눈높이에 가로로 길게 걸리는 낮은 테예요.",
    rim: "검정, 무광",
    lenses: ["스모크"],
    size: [142, 56, 26, 18, 140],
  }),
  sunglass({
    id: "meridian",
    name: "Meridian",
    category: "metal",
    price: 158000,
    description: "가는 은색 철사로 만든 작은 타원이에요.",
    rim: "은색, 무광 금속",
    lenses: ["스모크"],
    size: [132, 48, 32, 21, 140],
  }),
  sunglass({
    id: "veranda",
    name: "Veranda",
    category: "round",
    price: 184000,
    description: "바깥쪽이 살짝 올라가고 렌즈 색은 아래로 옅어져요.",
    rim: "검정, 유광",
    lenses: ["앰버"],
    size: [141, 54, 43, 17, 140],
  }),
  sunglass({
    id: "dune",
    name: "Dune",
    category: "round",
    price: 176000,
    description: "모래색 반투명 테라 얼굴에 부드럽게 앉아요.",
    rim: "모래색, 반투명",
    lenses: ["브라운"],
    size: [138, 49, 43, 20, 145],
  }),
  sunglass({
    id: "blind",
    name: "Blind",
    category: "metal",
    price: 162000,
    description: "모서리를 여섯 번 접은 얇은 금속 테예요.",
    rim: "검정, 무광 금속",
    lenses: ["그린"],
    size: [136, 51, 41, 19, 140],
  }),
  sunglass({
    id: "parasol",
    name: "Parasol",
    category: "bold",
    price: 206000,
    description: "얼굴에 그늘을 넓게 드리우는 커다란 상아색 테예요.",
    rim: "상아색, 유광",
    lenses: ["스모크"],
    size: [148, 58, 52, 18, 145],
  }),
  sunglass({
    id: "shade",
    name: "Shade",
    category: "round",
    price: 172000,
    description: "윗부분만 살짝 눌러 둥근 테가 편안해 보여요.",
    rim: "밝은 호피",
    lenses: ["그린"],
    size: [134, 47, 43, 21, 145],
  }),
];

/** 얼굴 사진도 선글라스가 넓을수록 넓게 찍혀 있다. */
const SPANS: Record<string, { span: number; mobileSpan: number }> = {
  noon: { span: 22, mobileSpan: 58 },
  curb: { span: 21.7, mobileSpan: 57.2 },
  lido: { span: 21.1, mobileSpan: 55.6 },
  glare: { span: 21.6, mobileSpan: 53.8 },
};
/** 홈 첫 화면. 눈높이(`y`)와 선글라스 너비(`span`)는 사진에서 잰 값(%)이다. 이름, 가격, 폭은 연결한 상품을 따라간다. */
export const banners: {
  image: string;
  mobileImage?: string;
  title: string;
  product: string;
  measure: { y: number; span: number; mobileY: number; mobileSpan: number };
}[] = ["noon", "curb", "lido", "glare"].map((id) => ({
  image: `${id}-wide.webp`,
  mobileImage: `${id}-tall.webp`,
  title: "",
  product: id,
  measure: { ...SPANS[id], y: 45, mobileY: 46 },
}));

/** 렌즈 색으로 물들여 보는 풍경. */
export const views = [
  { image: "view-sea.webp", title: "바다" },
  { image: "view-street.webp", title: "골목" },
];

/** 한낮의 정물. 누르면 사진 속 선글라스로 간다. */
export const closeups = [
  { image: "still-noon.webp", title: "Noon", product: "noon" },
  { image: "still-curb.webp", title: "Curb", product: "curb" },
  { image: "still-lido.webp", title: "Lido", product: "lido" },
  { image: "still-awning.webp", title: "Awning", product: "awning" },
];

/** 쓴 모습. 상세의 착용 사진과 같은 사진이다. */
export const looks: { image: string; title: string; items: string[] }[] = [
  "awning",
  "sill",
  "meridian",
  "blind",
  "veranda",
  "dune",
  "parasol",
  "shade",
].map((id) => ({
  image: `${id}-worn.webp`,
  title: items.find((item) => item.id === id)!.name,
  items: [id],
}));

export const sections: { title: string; image?: string; items: string[] }[] =
  [];

/** 매장 안내와 방문 예약. 0이 일요일이다. */
export const visit = {
  image: "store.webp",
  title: "써 보고 고르기",
  text: "고른 선글라스를 꺼내 두고 기다릴게요.",
  address: "서울시 견본구 한낮로 12, 1층",
  hours: "12:00–19:00, 월요일 휴무",
  times: ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  closedDays: [1],
  capacity: 1,
  days: 14,
};

export const detailNotice =
  "견본 상품이에요. 사진은 AI로 만들었고 가격, 치수, 재고는 예시예요. 실제 상품으로 바꿔 주세요.";
