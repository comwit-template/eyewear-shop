import { model, query } from "@comwit/state";
import { visits as api } from "../source";
import type { FullSlot } from "@/lib/visit";
import type { VisitsState } from "./types";
export const visits = model<VisitsState>({
  full: query<FullSlot[]>({ initialData: [], queryFn: () => api.findFull() }),
  placed: null,
  isSaving: false,
  error: null,
});
