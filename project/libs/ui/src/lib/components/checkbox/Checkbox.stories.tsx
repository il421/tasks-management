import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

// Default story with controls
export const Default: Story = {
  args: {
    label: "Option A",
    disabled: false,
  },
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return (
      <Checkbox
        {...args}
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
    );
  },
};

// Showcase all states
export const AllStates: Story = {
  render: () => {
    const [dynamic, setDynamic] = useState(false);
    return (
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
        }}
      >
        <Checkbox label="Unchecked" checked={false} onChange={() => {}} />
        <Checkbox label="Checked" checked={true} onChange={() => {}} />
        <Checkbox label="Disabled" disabled onChange={() => {}} />
        <Checkbox
          label="Disabled Checked"
          checked
          disabled
          onChange={() => {}}
        />
        <Checkbox
          label="Interactive"
          checked={dynamic}
          onChange={(e) => setDynamic(e.target.checked)}
        />
      </div>
    );
  },
};
