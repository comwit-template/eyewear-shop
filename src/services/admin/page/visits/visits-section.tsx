"use client";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/lib/components/ui/badge";
import { Button } from "@/lib/components/ui/button";
import { AdminPage, AdminPageHeader } from "@/services/admin/_components";
import {
  CommerceTable,
  CommerceToolbar,
  FilterSelect,
  type ListQuery,
} from "@/services/admin/_components/commerce";
import type { ListFilter } from "@/lib/commerce";
import { visitStatusLabel, type VisitView } from "@/lib/visit";

const TONE = {
  requested: "warning",
  confirmed: "success",
  cancelled: "secondary",
} as const;

export function VisitsSection(props: {
  query: ListQuery<VisitView>;
  filter: ListFilter;
  busy: boolean;
  onFilter(filter: Partial<ListFilter>): void;
  onPage(page: number): void;
  onRefresh(): void;
  onStatus(id: string, status: "confirmed" | "cancelled"): void;
}) {
  const columns: ColumnDef<VisitView>[] = [
    {
      accessorKey: "date",
      header: "방문 시각",
      cell: ({ row }) => (
        <span className="whitespace-nowrap font-medium tabular-nums">
          {row.original.dateLabel} {row.original.time}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: "손님",
      cell: ({ row }) => (
        <div>
          <p className="font-medium">{row.original.name}</p>
          <p className="text-caption text-muted-foreground">
            {row.original.phone}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "products",
      header: "꺼내 둘 선글라스",
      cell: ({ row }) =>
        row.original.products.map((product) => product.name).join(", ") || "—",
    },
    {
      accessorKey: "status",
      header: "상태",
      cell: ({ row }) => (
        <Badge variant={TONE[row.original.status]}>
          {row.original.statusLabel}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row: { original: visit } }) =>
        visit.status === "cancelled" ? null : (
          <div className="flex justify-end gap-2">
            {visit.status === "requested" && (
              <Button
                size="sm"
                disabled={props.busy}
                onClick={() => props.onStatus(visit.id, "confirmed")}
              >
                확정
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              disabled={props.busy}
              onClick={() => props.onStatus(visit.id, "cancelled")}
            >
              예약 취소
            </Button>
          </div>
        ),
    },
  ];
  return (
    <AdminPage width="6xl">
      <AdminPageHeader title="매장 방문" />
      <CommerceTable
        query={props.query}
        columns={columns}
        onPageChange={props.onPage}
        toolbar={
          <CommerceToolbar
            search={props.filter.search}
            onSearch={(search) => props.onFilter({ search })}
            onRefresh={props.onRefresh}
          >
            <FilterSelect
              value={props.filter.status}
              onChange={(status) => props.onFilter({ status })}
              options={Object.entries(visitStatusLabel).map(
                ([value, label]) => ({ value, label }),
              )}
            />
          </CommerceToolbar>
        }
      />
    </AdminPage>
  );
}
