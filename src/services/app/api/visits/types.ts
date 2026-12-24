import type { FullSlot, VisitInput, VisitView } from "@/lib/visit";
export type * from "@/lib/visit";
export interface VisitsAPI {
  /** 자리가 다 찬 시각만 준다. */
  findFull(): Promise<FullSlot[]>;
  create(input: VisitInput): Promise<VisitView>;
}
