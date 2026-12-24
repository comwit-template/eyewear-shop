/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import VisitsPage from "@/services/admin/page/visits";
import { adminRoutes } from "@/lib/admin-routes";
import { adminPageDecorators, adminPageParameters } from "./preview";

const meta = {
  id: "admin-visits",
  title: "어드민/매장 방문",
  component: VisitsPage,
  decorators: adminPageDecorators,
  parameters: { ...adminPageParameters(adminRoutes.visits) },
  tags: ["!autodocs"],
} satisfies Meta<typeof VisitsPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "목록" };
export const Empty: Story = {
  name: "빈 화면",
  parameters: { apiMock: { mode: "empty" } },
};
export const Loading: Story = {
  name: "로딩",
  parameters: { apiMock: { mode: "loading" } },
};
export const Error: Story = {
  name: "오류",
  parameters: { apiMock: { mode: "error" } },
};
