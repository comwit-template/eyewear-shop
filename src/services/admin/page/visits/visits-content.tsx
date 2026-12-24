"use client";
import { useAdminVisits } from "@/services/admin/state/visits";
import { VisitsSection } from "./visits-section";
export function VisitsContent() {
  const visits = useAdminVisits((s) => ({
    list: s.list.load({
      filter: s.filter,
      pageable: { page: s.page, limit: 20 },
    }),
    filter: s.filter,
    busy: s.isSaving,
    actions: s.actions,
  }));
  return (
    <VisitsSection
      query={visits.list}
      filter={visits.filter}
      busy={visits.busy}
      onFilter={visits.actions.setFilter}
      onPage={visits.actions.setPage}
      onRefresh={() => void visits.actions.refresh()}
      onStatus={(id, status) => void visits.actions.setStatus(id, status)}
    />
  );
}
