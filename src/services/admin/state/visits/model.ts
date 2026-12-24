import { keepPreviousData, model, query } from "@comwit/state";
import { adminVisits as api } from "@/services/admin/api/visits";
import { emptyPage, type ListFilter } from "@/lib/commerce";
import type { PageRequest, Pageable } from "@/server/repository/types";
import type { VisitView } from "@/lib/visit";
import type { DomainState } from "./types";
export const domain = model<DomainState>({
  list: query<
    Pageable<VisitView>,
    { filter: ListFilter; pageable: PageRequest }
  >({
    initialData: emptyPage<VisitView>(),
    queryFn: (arg) => api.findAll(arg.filter, arg.pageable),
    placeholderData: keepPreviousData,
  }),
  filter: { search: "", status: "" },
  page: 1,
  isSaving: false,
  error: null,
});
