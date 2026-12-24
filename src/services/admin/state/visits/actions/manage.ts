import { action } from "@comwit/state";
import { adminVisits as api } from "@/services/admin/api/visits";
import { mutate } from "@/lib/commerce-state";
import type { ListFilter } from "@/lib/commerce";
import type { DomainActions } from "../types";
import { domain } from "../model";
export const manageActions = action<DomainActions>(({ state }) => {
  class ManageActions {
    private model = state(domain);
    setFilter(filter: Partial<ListFilter>) {
      this.model.filter = { ...this.model.filter, ...filter };
      this.model.page = 1;
    }
    setPage(page: number) {
      this.model.page = page;
    }
    async refresh() {
      await this.model.list.refetch();
    }
    async setStatus(id: string, status: "confirmed" | "cancelled") {
      await mutate(this.model, async () => {
        await api.setStatus(id, status);
        await this.refresh();
      });
    }
  }
  return new ManageActions();
});
