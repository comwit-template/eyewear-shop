import type { AdminVisitsAPI } from "@/services/admin/api/visits";
import { visitStatusLabel } from "@/lib/visit";
import { findItem, list, mockApi } from "../runtime";
export const adminVisits = {
  findAll: mockApi<AdminVisitsAPI["findAll"]>((db, filter, page) =>
    list(db.visits, filter, page),
  ),
  setStatus: mockApi<AdminVisitsAPI["setStatus"]>((db, id, status) => {
    Object.assign(findItem(db.visits, id), {
      status,
      statusLabel: visitStatusLabel[status],
    });
  }),
} satisfies AdminVisitsAPI;
