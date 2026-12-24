import type { Query } from "@comwit/state";
import type { FullSlot, VisitInput, VisitView } from "@/lib/visit";
export type VisitsState = {
  full: Query<FullSlot[]>;
  /** 방금 마친 예약. 이 브라우저에만 기억한다. */
  placed: VisitView | null;
  isSaving: boolean;
  error: string | null;
};
export type VisitsActions = {
  create(input: Omit<VisitInput, "requestKey">): Promise<void>;
  /** 이 브라우저에서 마친 지난 예약을 불러온다. */
  restore(): void;
  /** 예약 화면을 처음으로 되돌린다. 매장에 남은 예약은 지우지 않는다. */
  reset(): void;
};
