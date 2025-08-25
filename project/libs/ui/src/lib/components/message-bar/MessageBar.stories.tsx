import type { Meta, StoryObj } from "@storybook/react";
import { MessageBar } from "./MessageBar";

const meta: Meta<typeof MessageBar> = {
  title: "Components/MessageBar",
  component: MessageBar,
  argTypes: {
    valiant: {
      control: { type: "radio" },
      options: ["success", "danger"],
    },
    children: {
      control: "text",
      defaultValue: "This is a message bar",
    },
    onClick: { action: "clicked" },
    className: { control: false },
  },
};
export default meta;

type Story = StoryObj<typeof MessageBar>;

export const Success: Story = {
  args: {
    valiant: "success",
    children: "Operation completed successfully!",
  },
};

export const Danger: Story = {
  args: {
    valiant: "danger",
    children: "Something went wrong. Please try again.",
  },
};
