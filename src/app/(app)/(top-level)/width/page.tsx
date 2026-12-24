import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Width from "@/services/app/page/width";

export const metadata = buildMetadata({
  title: storefrontText.width,
  description:
    "지금 쓰는 안경이나 얼굴의 폭을 넣으면 맞는 선글라스를 찾아 줘요.",
  path: "/width",
});

export default function Page() {
  return <Width />;
}
