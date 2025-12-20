import type { Meta, StoryObj } from "@storybook/react-vite";
import { TailwindSizePage } from "./TailwindSize";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Utils/TailwindSize",
  component: TailwindSizePage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof TailwindSizePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ScreenSize: Story = {};
