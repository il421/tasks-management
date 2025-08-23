import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: {
    label: { control: "text" },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    indeterminate: { control: "boolean" },
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

// Default interactive story
export const Default: Story = {
  args: {
    label: "Subscribe",
    checked: false,
    disabled: false,
    indeterminate: false,
  },
  render: (args: any) => {
    const [checked, setChecked] = useState(args?.checked ?? false);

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
      <div style={{ display: "grid", gap: "1rem" }}>
        <div>
          <p>Unchecked</p>
          <Checkbox checked={false} label="Unchecked" onChange={() => {}} />
        </div>
        <div>
          <p>Checked</p>
          <Checkbox checked={true} label="Checked" onChange={() => {}} />
        </div>
        <div>
          <p>Indeterminate</p>
          <Checkbox indeterminate label="Indeterminate" onChange={() => {}} />
        </div>
        <div>
          <p>Disabled (unchecked)</p>
          <Checkbox checked={false} disabled label="Disabled" />
        </div>
        <div>
          <p>Disabled (checked)</p>
          <Checkbox checked={true} disabled label="Disabled" />
        </div>
        <div>
          <p>Interactive (click me)</p>
          <Checkbox
            checked={dynamic}
            label="Interactive"
            onChange={(e) => setDynamic(e.target.checked)}
          />
        </div>
      </div>
    );
  },
};
