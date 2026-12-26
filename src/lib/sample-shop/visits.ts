import type { VisitsAPI } from "@/services/app/api/visits";
import { dateLabel, visitDays, type FullSlot } from "@/lib/visit";
import { read, write } from "./browser";
import { sampleData } from "./catalog";

const VISITS = "sample-shop:visits";

/** 견본 매장의 찬 시각. 여는 날마다 한두 자리씩 비워 두지 않고, 이 브라우저에서 잡은 자리도 함께 막는다. */
function full(): FullSlot[] {
  const { visit } = sampleData.home;
  if (!visit) return [];
  const booked = visitDays(visit).flatMap(({ date, day, closed }) =>
    closed
      ? []
      : [day % visit.times.length, (day * 3 + 1) % visit.times.length].map(
          (index) => ({ date, time: visit.times[index] }),
        ),
  );
  return [...booked, ...read<FullSlot[]>(VISITS, [])];
}

/** 예약을 이 브라우저에만 남긴다. 매장에 접수되지 않는다. */
export const sampleVisits: VisitsAPI = {
  findFull: async () => full(),
  async create({ name, phone, date, time, productIds }) {
    if (!name.trim()) throw new Error("이름을 적어 주세요.");
    if (!/^[0-9+ -]{8,20}$/.test(phone.trim()))
      throw new Error("연락처를 확인해 주세요.");
    if (full().some((slot) => slot.date === date && slot.time === time))
      throw new Error("선택한 시간은 마감했습니다. 다른 시간을 선택해 주세요.");
    write(VISITS, [...read<FullSlot[]>(VISITS, []), { date, time }].slice(-10));
    return {
      id: `sample-visit-${date}-${time}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      dateLabel: dateLabel(date),
      products: sampleData.products
        .filter((product) => productIds.includes(product.id))
        .map(({ id, name }) => ({ id, name })),
      status: "requested",
      statusLabel: "견본 예약",
      createdLabel: "",
    };
  },
};
