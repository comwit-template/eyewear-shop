"use server";
import { createAction } from "@/lib/utils";
import { commerceAction } from "@/server/commerce";
import { storefrontRepository, visitRepository } from "@/server/repository";
import { storefrontSchema } from "@/lib/storefront";
import type { FullSlot } from "@/lib/visit";
async function _findFull(): Promise<FullSlot[]> {
  return commerceAction(async () => {
    const raw = await storefrontRepository.find();
    const visit = raw ? storefrontSchema.parse(JSON.parse(raw)).visit : null;
    return visit ? visitRepository.findFull(visit.capacity) : [];
  });
}
export const findFull = createAction(_findFull);
