import type { StorefrontView } from "@/lib/storefront";
import type { Query } from "@comwit/state";
import type { PageRequest, Pageable } from "@/server/repository/types";
import type {
  ListFilter,
  ProductView,
  OrderView,
  ShipmentInput,
  RefundInput,
  StockInput,
  MovementView,
  CategoryView,
  WidthFit,
} from "@/lib/commerce";
export type * from "@/lib/commerce";
export type ListArgs = { filter: ListFilter; pageable: PageRequest };
export type DomainState = {
  home: Query<StorefrontView | null>;
  list: Query<Pageable<ProductView>, ListArgs>;
  filter: ListFilter;
  page: number;
  /** 폭으로 고르기에서 고른 값. 화면을 옮겨도 남는다. */
  fit: WidthFit;
  isSaving: boolean;
  error: string | null;
  /** 세 번째 제네릭이 seed 모양: 목록 항목이 곧 상세라 `ProductView` 그대로다(파생 프로젝트는 요약 타입으로 좁힌다). */
  detail: Query<ProductView | null, string, ProductView>;
  categories: Query<CategoryView[]>;
};
export type DomainActions = {
  setFilter(filter: Partial<ListFilter>): void;
  setPage(page: number): void;
  navigatePage(page: number, query: string): void;
  refresh(): Promise<void>;
  setFit(fit: Partial<Omit<WidthFit, "chosen">>): void;
};
