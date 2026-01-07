import { Toast } from "./Toast";
import type { ToastType } from "./Toast";
import type { Meta, StoryObj } from "@storybook/react";

export default {
  title: "Components/Toast",
  component: Toast,
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["success", "error", "info"] as ToastType[],
    },
    message: { control: "text" },
    duration: { control: { type: "number", min: 0, step: 500 } },
  },
} as Meta<typeof Toast>;

type Story = StoryObj<typeof Toast>;

export const Playground: Story = {
  args: {
    type: "info",
    message: "Це універсальний Toast!",
    duration: 3000, // початковий час зникання 3 секунди
  },
};
