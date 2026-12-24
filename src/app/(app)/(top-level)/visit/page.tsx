import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Visit from "@/services/app/page/visit";

export const metadata = buildMetadata({
  title: storefrontText.visit,
  description: "매장에 들러 고른 선글라스를 써 봐요.",
  path: "/visit",
});

export default function Page() {
  return <Visit />;
}
