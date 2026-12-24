import { resolveActions } from "@/lib/utils";
export * from "./types";
import { findFull } from "./actions/find-full";
import { create } from "./actions/create";
export const visits = resolveActions({ findFull, create });
