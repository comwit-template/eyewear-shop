import type { Query } from "@comwit/state";
import type { ListFilter } from "@/lib/commerce";
import type { VisitView } from "@/lib/visit";
import type { PageRequest, Pageable } from "@/server/repository/types";
export type DomainState = {
  list: Query<
    Pageable<VisitView>,
    { filter: ListFilter; pageable: PageRequest }
  >;
  filter: ListFilter;
  page: number;
  isSaving: boolean;
  error: string | null;
};
export type DomainActions = {
  setFilter(filter: Partial<ListFilter>): void;
  setPage(page: number): void;
  refresh(): Promise<void>;
  setStatus(id: string, status: "confirmed" | "cancelled"): Promise<void>;
};
