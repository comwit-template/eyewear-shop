import type { ListFilter } from "@/lib/commerce";
import type { VisitView } from "@/lib/visit";
import type { PageRequest, Pageable } from "@/server/repository/types";
export interface AdminVisitsAPI {
  findAll(
    filter: ListFilter,
    pageable: PageRequest,
  ): Promise<Pageable<VisitView>>;
  setStatus(id: string, status: "confirmed" | "cancelled"): Promise<void>;
}
