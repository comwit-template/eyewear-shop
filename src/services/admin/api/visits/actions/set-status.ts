"use server";
import { z } from "zod";
import { createAction } from "@/lib/utils";
import { entityId } from "@/lib/commerce";
import { requireAdmin } from "@/server/auth";
import { commerceAction } from "@/server/commerce";
import { visitRepository } from "@/server/repository";
async function _setStatus(
  id: string,
  status: "confirmed" | "cancelled",
): Promise<void> {
  return commerceAction(async () => {
    const actor = await requireAdmin();
    await visitRepository.setStatus(
      entityId.parse(id),
      z.enum(["confirmed", "cancelled"]).parse(status),
      actor.id,
    );
  });
}
export const setStatus = createAction(_setStatus);
