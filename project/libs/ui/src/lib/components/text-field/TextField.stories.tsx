import type { Meta, StoryObj } from "@storybook/react";
import { TextField } from "./TextField";

const meta: Meta<typeof TextField> = {
  title: "Components/TextField",
  component: TextField,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", width: "300px" }}>
      <TextField label="Default" placeholder="Type here" />
      <TextField label="Focused" placeholder="Click me" />
      <TextField label="Disabled" disabled placeholder="Can't type" />
    </div>
  ),
};
