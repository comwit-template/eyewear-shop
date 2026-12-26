/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Width from "@/services/app/page/width";
import { sampleStore } from "../fixtures";

const meta = {
  id: "shop-width",
  title: "쇼핑몰/폭으로 고르기",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/width" } },
    apiMock: { data: sampleStore },
  },
  render: () => (
    <TopLevelLayout>
      <Width />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "폭을 적어 가까운 선글라스 찾기",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const number = await canvas.findByRole("textbox", { name: "폭(mm)" });
    await userEvent.clear(number);
    await userEvent.type(number, "150");
    await expect(
      canvas.getByRole("slider", { name: "폭 밀어서 맞추기" }),
    ).toHaveValue("150");
    await expect(canvas.getByText(/150mm 기준/)).toBeInTheDocument();
    await expect(
      canvas.getAllByRole("link", { name: /원/ })[0],
    ).toHaveTextContent("150mm");
  },
};
export const Empty: Story = {
  name: "치수를 적은 선글라스 없음",
  parameters: { apiMock: { mode: "empty" } },
};
