import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Visit from "@/services/app/page/visit";

export const metadata = buildMetadata({
  title: storefrontText.visit,
  description: "매장 방문 시간과 착용해 볼 선글라스를 선택할 수 있습니다.",
  path: "/visit",
});

export default function Page() {
  return <Visit />;
}
