import { Input } from "./Input";
import type { Meta, StoryObj } from "@storybook/react";

export default {
  title: "Components/Input",
  component: Input,
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["text", "password", "number"],
    },
    clearable: { control: "boolean" },
    placeholder: { control: "text" },
  },
} as Meta<typeof Input>;

type Story = StoryObj<typeof Input>;

export const Playground: Story = {
  args: {
    type: "text",
    clearable: false,
    placeholder: "Type something...",
  },
};