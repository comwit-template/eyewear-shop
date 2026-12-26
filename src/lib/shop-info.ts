/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "MIDDAY",
  /** 첫 화면 벽에 그림자로 지는 큰 글씨와 바닥글의 이름. */
  wordmark: "Midday",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "안경테나 얼굴 폭을 기준으로 선글라스의 크기와 가격을 비교하고 렌즈 색을 골라 보세요.",
  company: "미드데이",
  owner: "홍길동",
  businessNumber: "000-00-00000",
  mailOrderNumber: "0000-지역-0000",
  address: "서울시 견본구 한낮로 12, 1층",
  /** 하단에 나온다. 비우면 나오지 않는다. */
  hours: "12:00–19:00, 월요일 휴무",
  phone: "010-0000-0000",
  email: "hello@example.com",
} as const;
