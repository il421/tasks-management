import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./Textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    label: "Message",
    placeholder: "Enter your message",
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", width: "300px" }}>
      <Textarea label="Default" placeholder="Type here" />
      <Textarea label="Focused" placeholder="Click me" />
      <Textarea label="Disabled" disabled placeholder="Can't type" />
    </div>
  ),
};
