"use client";
import { Suspense, type ComponentProps } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { HomeContent } from "./content";
import { HomeSkeleton } from "./skeleton";
export { NewArrivals } from "./new-arrivals";
export { HomeWidth } from "./home-width";
export { HomeLens } from "./home-lens";
export { NewArrivalsSkeleton } from "./skeleton";
export default function Home(props: ComponentProps<typeof HomeContent>) {
  return (
    <AppScreen>
      <Suspense fallback={<HomeSkeleton />}>
        <HomeContent {...props} />
      </Suspense>
    </AppScreen>
  );
}
