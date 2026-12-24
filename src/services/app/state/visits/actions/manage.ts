import { action } from "@comwit/state";
import { mutate, newRequestKey } from "@/lib/commerce-state";
import { read, write } from "@/lib/sample-shop/browser";
import { koreanNow, type VisitInput, type VisitView } from "@/lib/visit";
import { visits as api } from "../../source";
import { visits } from "../model";
import type { VisitsActions } from "../types";

const PLACED = "visit:placed";

export const manageActions = action<VisitsActions>(({ state }) => {
  class ManageActions {
    private model = state(visits);
    // 실패한 뒤 다시 보내도 같은 예약으로 받게 요청키를 이어 쓴다.
    private requestKey = newRequestKey();
    async create(input: Omit<VisitInput, "requestKey">) {
      await mutate(this.model, async () => {
        const placed = await api.create({
          ...input,
          requestKey: this.requestKey,
        });
        this.model.placed = placed;
        this.requestKey = newRequestKey();
        write(PLACED, placed);
      });
      await this.model.full.refetch();
    }
    restore() {
      const saved = read<VisitView | null>(PLACED, null);
      if (saved && saved.date >= koreanNow().date) this.model.placed = saved;
    }
    reset() {
      this.model.placed = null;
      this.model.error = null;
      write(PLACED, null);
    }
  }
  return new ManageActions();
});
