import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import type { Database } from "@/server/db";
import * as schema from "@/server/db/schema";
import { emptyStorefront } from "@/lib/storefront";
import { visitDays, type VisitSettings } from "@/lib/visit";

const context = vi.hoisted(() => ({
  db: null as Database | null,
  admin: true,
}));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));
vi.mock("@/server/config", () => ({ config: { SHOP_NAME: "Test shop" } }));
vi.mock("@/server/auth", () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error("Unauthorized");
    return { id: "admin" };
  },
}));
vi.mock("@/lib/utils", () => ({ createAction: (fn: unknown) => fn }));
vi.mock("@/server/commerce", async () => ({
  ...(await import("@/server/commerce/presenters")),
  commerceAction: (work: () => unknown) => work(),
}));
import { storefrontRepository } from "@/server/repository";
import { create } from "@/services/app/api/visits/actions/create";
import { findFull } from "@/services/app/api/visits/actions/find-full";
import { findAll } from "@/services/admin/api/visits/actions/find-all";
import { setStatus } from "@/services/admin/api/visits/actions/set-status";

const settings: VisitSettings = {
  title: "매장",
  text: "",
  address: "",
  hours: "",
  times: ["12:00", "13:00"],
  closedDays: [1],
  capacity: 1,
  days: 14,
};
const days = visitDays(settings);
const open = days.filter((day) => !day.closed).map((day) => day.date);
const closed = days.find((day) => day.closed)!.date;
let requests = 0;
const input = (patch = {}) => ({
  name: "홍길동",
  phone: `010-0000-${String(++requests).padStart(4, "0")}`,
  date: open[0],
  time: "12:00",
  productIds: [],
  agreed: true as const,
  requestKey: `request-${requests}`,
  ...patch,
});
const everything = () =>
  findAll({ search: "", status: "" }, { page: 1, limit: 20 });

let dir: string;
let client: Client;
beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), "shop-visit-test-"));
  client = createClient({ url: `file:${join(dir, "db.sqlite")}` });
  context.db = drizzle(client, { schema }) as unknown as Database;
  context.admin = true;
  await migrate(context.db, { migrationsFolder: "./migrations" });
  await storefrontRepository.save({ ...emptyStorefront(), visit: settings });
});
afterEach(() => {
  client.close();
  rmSync(dir, { recursive: true, force: true });
});

it("books an open time once and frees it when the shop cancels", async () => {
  const first = input();
  const placed = await create(first);
  expect(placed).toMatchObject({ time: "12:00", status: "requested" });
  // 끊겨서 다시 보낸 같은 요청은 새 예약이 되지 않는다.
  expect((await create(first)).id).toBe(placed.id);
  expect(await findFull()).toEqual([{ date: open[0], time: "12:00" }]);
  await expect(create(input())).rejects.toThrow("자리가 찼어요");

  await setStatus(placed.id, "confirmed");
  expect((await everything()).items).toMatchObject([{ statusLabel: "확정" }]);
  await setStatus(placed.id, "cancelled");
  expect(await findFull()).toEqual([]);
  await expect(create(input())).resolves.toMatchObject({ time: "12:00" });
  await expect(setStatus(placed.id, "confirmed")).rejects.toThrow("취소한");
});

it("refuses closed days, unknown times, past dates and a missing consent", async () => {
  for (const patch of [
    { date: closed },
    { time: "09:00" },
    { date: "2020-01-02" },
  ])
    await expect(create(input(patch))).rejects.toThrow("받지 않는 시각");
  await expect(
    create(input({ agreed: false }) as Parameters<typeof create>[0]),
  ).rejects.toThrow("동의");
  await storefrontRepository.save(emptyStorefront());
  await expect(create(input())).rejects.toThrow("예약을 받지 않아요");
  expect((await everything()).total).toBe(0);
});

it("limits open bookings per phone number however it is typed", async () => {
  for (const [index, phone] of [
    "010-1234-5678",
    "01012345678",
    "010 1234 5678",
  ].entries())
    await create(input({ phone, date: open[index] }));
  await expect(
    create(input({ phone: "010-1234-5678", date: open[3] })),
  ).rejects.toThrow("이 연락처로");
  const found = await findAll(
    { search: "010-1234-5678", status: "requested" },
    { page: 1, limit: 20 },
  );
  expect(found.items.map((visit) => visit.phone)).toEqual(
    Array(3).fill("010-1234-5678"),
  );
});

it("keeps names and phone numbers for administrators only", async () => {
  await create(input());
  expect(Object.keys((await findFull())[0])).toEqual(["date", "time"]);
  context.admin = false;
  await expect(everything()).rejects.toThrow("Unauthorized");
  await expect(setStatus("x", "cancelled")).rejects.toThrow("Unauthorized");
});
