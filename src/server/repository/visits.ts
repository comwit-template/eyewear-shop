import "server-only";
import {
  and,
  asc,
  desc,
  eq,
  gte,
  isNull,
  like,
  ne,
  or,
  sql,
} from "drizzle-orm";
import { getDb } from "@/server/db";
import { visitRequests } from "@/server/db/schema";
import type { ListFilter } from "@/lib/commerce";
import {
  isOpenSlot,
  koreanNow,
  type FullSlot,
  type VisitInput,
  type VisitSettings,
  type VisitStatus,
} from "@/lib/visit";
import { atomic } from "./atomic";
import {
  audit,
  ensure,
  offset,
  paginate,
  stamp,
  updated,
} from "./commerce-support";
import { uuid } from "./id";
import type { PageRequest } from "./types";

export type VisitRow = typeof visitRequests.$inferSelect;
const live = isNull(visitRequests.deletedAt);
const taken = and(live, ne(visitRequests.status, "cancelled"));
/** 한 연락처로 앞날에 잡아 둘 수 있는 예약 수. */
const PER_PHONE = 3;
const digits = (phone: string) => phone.replaceAll(/\D/g, "");

/** 내일부터 자리가 다 찬 시각. 이름과 연락처는 내보내지 않는다. */
export async function findFull(capacity: number): Promise<FullSlot[]> {
  const db = await getDb();
  return db
    .select({ date: visitRequests.visitDate, time: visitRequests.visitTime })
    .from(visitRequests)
    .where(and(taken, gte(visitRequests.visitDate, koreanNow().date)))
    .groupBy(visitRequests.visitDate, visitRequests.visitTime)
    .having(sql`count(*) >= ${capacity}`);
}

export async function create(
  input: VisitInput,
  products: { id: string; name: string }[],
  settings: VisitSettings,
): Promise<VisitRow> {
  ensure(isOpenSlot(settings, input), "예약을 받지 않는 시각이에요.");
  const phone = digits(input.phone);
  return atomic(async (db, add) => {
    // 같은 요청을 다시 보내면 처음 예약을 그대로 돌려준다.
    const [same] = await db
      .select()
      .from(visitRequests)
      .where(eq(visitRequests.requestKey, input.requestKey));
    if (same) return same;
    const slot = await db
      .select({ id: visitRequests.id })
      .from(visitRequests)
      .where(
        and(
          taken,
          eq(visitRequests.visitDate, input.date),
          eq(visitRequests.visitTime, input.time),
        ),
      );
    ensure(
      slot.length < settings.capacity,
      "방금 자리가 찼어요. 다른 시각을 골라 주세요.",
    );
    const mine = await db
      .select({ id: visitRequests.id })
      .from(visitRequests)
      .where(
        and(
          taken,
          eq(visitRequests.phone, phone),
          gte(visitRequests.visitDate, koreanNow().date),
        ),
      );
    ensure(
      mine.length < PER_PHONE,
      "이 연락처로 잡아 둔 예약이 있어요. 매장으로 연락해 주세요.",
    );
    const row: VisitRow = {
      id: uuid(),
      requestKey: input.requestKey,
      name: input.name,
      phone,
      visitDate: input.date,
      visitTime: input.time,
      products: JSON.stringify(products),
      status: "requested",
      ...stamp(),
    };
    add(db.insert(visitRequests).values(row));
    return row;
  });
}

export async function findAll(filter: ListFilter, pageable: PageRequest) {
  const db = await getDb();
  const search = `%${filter.search.replaceAll(/[%_]/g, "")}%`;
  const number = digits(filter.search);
  const where = and(
    live,
    filter.status
      ? eq(visitRequests.status, filter.status as VisitStatus)
      : undefined,
    filter.search
      ? or(
          like(visitRequests.name, search),
          number ? like(visitRequests.phone, `%${number}%`) : undefined,
        )
      : undefined,
  );
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(visitRequests)
      .where(where)
      .orderBy(desc(visitRequests.visitDate), asc(visitRequests.visitTime))
      .limit(pageable.limit)
      .offset(offset(pageable)),
    db
      .select({ total: sql<number>`count(*)` })
      .from(visitRequests)
      .where(where),
  ]);
  return paginate(items, Number(total), pageable);
}

export async function setStatus(
  id: string,
  status: "confirmed" | "cancelled",
  actorId: string,
) {
  await atomic(async (db, add) => {
    const [row] = await db
      .select()
      .from(visitRequests)
      .where(and(eq(visitRequests.id, id), live));
    ensure(row, "예약을 찾을 수 없습니다.", "NOT_FOUND");
    ensure(row.status !== "cancelled", "이미 취소한 예약입니다.");
    if (row.status === status) return;
    add(
      db
        .update(visitRequests)
        .set({ status, ...updated() })
        .where(eq(visitRequests.id, id)),
    );
    add(audit(db, actorId, `visit.${status}`, id));
  });
}
