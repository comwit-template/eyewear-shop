"use server";
import { createAction } from "@/lib/utils";
import { commerceAction, presentVisit } from "@/server/commerce";
import {
  CommerceError,
  catalogRepository,
  storefrontRepository,
  visitRepository,
} from "@/server/repository";
import { storefrontSchema } from "@/lib/storefront";
import { visitInputSchema, type VisitInput, type VisitView } from "@/lib/visit";
async function _create(value: VisitInput): Promise<VisitView> {
  return commerceAction(async () => {
    const input = visitInputSchema.parse(value);
    const raw = await storefrontRepository.find();
    const visit = raw ? storefrontSchema.parse(JSON.parse(raw)).visit : null;
    if (!visit) throw new CommerceError("지금은 방문 예약을 받지 않아요.");
    const products = await Promise.all(
      [...new Set(input.productIds)].map(async (id) => {
        const product = await catalogRepository.findById(id, true);
        return { id: product.id, name: product.name };
      }),
    );
    return presentVisit(await visitRepository.create(input, products, visit));
  });
}
export const create = createAction(_create);
