/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Visit from "@/services/app/page/visit";
import { sampleStore } from "../fixtures";

const meta = {
  id: "shop-visit",
  title: "쇼핑몰/매장 방문",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/visit" } },
  },
  render: () => (
    <TopLevelLayout>
      <Visit />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  name: "견본 매장",
  parameters: { apiMock: { data: sampleStore } },
};
export const Closed: Story = { name: "예약을 받지 않음" };
