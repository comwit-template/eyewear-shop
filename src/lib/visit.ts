import { z } from "zod";
import { entityId } from "@/lib/commerce";
import { imageSchema } from "@/lib/commerce/image";

export const visitDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const visitTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

/** 매장 안내와 예약을 받는 규칙. 홈 문서에 저장하고 관리자 설정에서 고친다. */
export const visitSettingsSchema = z.object({
  image: imageSchema.optional(),
  title: z.string().trim().min(1).max(60),
  text: z.string().trim().max(300).default(""),
  address: z.string().trim().max(120).default(""),
  hours: z.string().trim().max(120).default(""),
  /** 예약을 받는 시각. */
  times: z.array(visitTime).max(24).default([]),
  /** 쉬는 요일. 0이 일요일이다. */
  closedDays: z.array(z.number().int().min(0).max(6)).max(7).default([]),
  /** 한 시각에 받는 예약 수. */
  capacity: z.number().int().min(1).max(20).default(1),
  /** 며칠 뒤까지 예약을 받는지. */
  days: z.number().int().min(1).max(60).default(14),
});
export type VisitSettings = z.infer<typeof visitSettingsSchema>;

/** 한 번에 써 볼 수 있게 꺼내 두는 선글라스 수. */
export const MAX_TRY = 3;

export const visitInputSchema = z.object({
  name: z.string().trim().min(1, "이름을 적어 주세요.").max(40),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+ -]{8,20}$/, "연락처를 확인해 주세요."),
  date: visitDate,
  time: visitTime,
  productIds: z.array(entityId).max(MAX_TRY).default([]),
  agreed: z.literal(true, "개인정보 이용에 동의해 주세요."),
  requestKey: z
    .string()
    .min(8)
    .max(100)
    .regex(/^[a-zA-Z0-9_-]+$/),
});
export type VisitInput = z.infer<typeof visitInputSchema>;
export type VisitStatus = "requested" | "confirmed" | "cancelled";
export const visitStatusLabel: Record<VisitStatus, string> = {
  requested: "확인 전",
  confirmed: "확정",
  cancelled: "취소",
};
export type VisitView = {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  dateLabel: string;
  products: { id: string; name: string }[];
  status: VisitStatus;
  statusLabel: string;
  createdLabel: string;
};
/** 자리가 다 찬 시각. */
export type FullSlot = { date: string; time: string };

const DAY = 86_400_000;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const parse = (date: string) => new Date(`${date}T00:00:00Z`);
/** 한국 시간의 날짜와 시각. */
export function koreanNow(now = new Date()) {
  const text = new Date(now.getTime() + 9 * 3_600_000).toISOString();
  return { date: text.slice(0, 10), time: text.slice(11, 16) };
}
export function dateLabel(date: string) {
  const day = parse(date);
  return `${day.getUTCMonth() + 1}월 ${day.getUTCDate()}일 ${WEEKDAYS[day.getUTCDay()]}요일`;
}
/** 내일부터 예약을 받는 날까지. 쉬는 날도 함께 주고 고르지 못하게 표시한다. */
export function visitDays(settings: VisitSettings, now = new Date()) {
  const today = parse(koreanNow(now).date).getTime();
  return Array.from({ length: settings.days }, (_, index) => {
    const day = new Date(today + (index + 1) * DAY);
    const weekday = day.getUTCDay();
    return {
      date: day.toISOString().slice(0, 10),
      day: day.getUTCDate(),
      month: day.getUTCMonth() + 1,
      weekday: WEEKDAYS[weekday],
      closed: settings.closedDays.includes(weekday),
    };
  });
}
/** 예약을 받는 날과 시각인지. 화면과 서버가 같은 규칙을 쓴다. */
export const isOpenSlot = (
  settings: VisitSettings,
  { date, time }: FullSlot,
  now = new Date(),
) =>
  settings.times.includes(time) &&
  visitDays(settings, now).some((day) => day.date === date && !day.closed);
