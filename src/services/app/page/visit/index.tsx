"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { shopInfo } from "@/lib/shop-info";
import { storefrontText as text } from "@/lib/ui-text";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useHydrated } from "@/services/app/_components/use-hydrated";
import { useCatalog } from "@/services/app/state/catalog";
import { VisitForm } from "./visit-form";

/** 매장 안내와 방문 예약. 사진, 주소, 받는 시각은 관리자 설정에서 고친다. */
export default function Visit() {
  return (
    <AppScreen>
      <main className="md-page">
        <Suspense fallback={<h1 className="shop-page-title">{text.visit}</h1>}>
          <Store />
        </Suspense>
        <ShopFooter />
      </main>
    </AppScreen>
  );
}

function Store() {
  const visit = useCatalog((s) => s.home.suspend()).data?.visit;
  // 고를 수 있는 날은 보는 사람의 오늘에서 셈한다.
  const hydrated = useHydrated();
  if (!visit)
    return (
      <>
        <h1 className="shop-page-title">{text.visit}</h1>
        <EmptyState title="지금은 방문 예약을 받지 않아요." />
      </>
    );
  return (
    <div className="md-visit">
      <div className="md-visit-store">
        {visit.image && (
          <img
            src={visit.image.url}
            width={visit.image.width}
            height={visit.image.height}
            alt="매장"
          />
        )}
        <h1 className="shop-page-title">{visit.title}</h1>
        {visit.text && <p>{visit.text}</p>}
        <dl>
          {[
            ["주소", visit.address],
            ["여는 시간", visit.hours],
            ["전화", shopInfo.phone],
          ].map(
            ([name, value]) =>
              value && (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ),
          )}
        </dl>
      </div>
      {hydrated && visit.times.length > 0 && <VisitForm settings={visit} />}
    </div>
  );
}
