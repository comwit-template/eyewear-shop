import type { VisitsAPI } from "@/services/app/api/visits";
import { dateLabel, visitStatusLabel } from "@/lib/visit";
import { mockApi } from "../runtime";
export const visits = {
  findFull: mockApi<VisitsAPI["findFull"]>((db) =>
    db.visits.map(({ date, time }) => ({ date, time })),
  ),
  create: mockApi<VisitsAPI["create"]>(
    (db, { name, phone, date, time, productIds }) => {
      const placed = {
        id: crypto.randomUUID(),
        name,
        phone,
        date,
        time,
        dateLabel: dateLabel(date),
        products: db.products
          .filter((product) => productIds.includes(product.id))
          .map(({ id, name }) => ({ id, name })),
        status: "requested" as const,
        statusLabel: visitStatusLabel.requested,
        createdLabel: "",
      };
      db.visits.push(placed);
      return placed;
    },
  ),
} satisfies VisitsAPI;
