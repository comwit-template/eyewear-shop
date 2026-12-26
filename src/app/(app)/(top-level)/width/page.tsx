import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Width from "@/services/app/page/width";

export const metadata = buildMetadata({
  title: storefrontText.width,
  description:
    "지금 쓰는 안경테나 얼굴 폭을 기준으로 선글라스의 폭 차이와 가격을 비교하세요.",
  path: "/width",
});

export default function Page() {
  return <Width />;
}
