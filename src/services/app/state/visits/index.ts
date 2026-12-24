"use client";
export * from "./types";
import { create } from "@comwit/state";
import { visits } from "./model";
import { manageActions } from "./actions/manage";
import type { VisitsActions, VisitsState } from "./types";
export const useVisits = create<VisitsState, VisitsActions>(visits, {
  actions: [manageActions],
});
