"use server";
import { createAction } from "@/lib/utils";
import { listFilterSchema, pageSchema, type ListFilter } from "@/lib/commerce";
import type { VisitView } from "@/lib/visit";
import { requireAdmin } from "@/server/auth";
import { commerceAction, presentVisit } from "@/server/commerce";
import { visitRepository } from "@/server/repository";
import type { PageRequest, Pageable } from "@/server/repository/types";
async function _findAll(
  filter: ListFilter,
  pageable: PageRequest,
): Promise<Pageable<VisitView>> {
  return commerceAction(async () => {
    await requireAdmin();
    const result = await visitRepository.findAll(
      listFilterSchema.parse(filter),
      pageSchema.parse(pageable),
    );
    return { ...result, items: result.items.map(presentVisit) };
  });
}
export const findAll = createAction(_findAll);
