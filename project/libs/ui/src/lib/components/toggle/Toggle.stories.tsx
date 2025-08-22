import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Toggle } from "./Toggle";

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  argTypes: {
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

// Default interactive story
export const Default: Story = {
  args: {
    checked: false,
    disabled: false,
  },
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false);
    return (
      <Toggle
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
          <Toggle checked={false} onChange={() => {}} />
        </div>
        <div>
          <p>Checked</p>
          <Toggle checked={true} onChange={() => {}} />
        </div>
        <div>
          <p>Disabled (unchecked)</p>
          <Toggle checked={false} disabled onChange={() => {}} />
        </div>
        <div>
          <p>Disabled (checked)</p>
          <Toggle checked={true} disabled onChange={() => {}} />
        </div>
        <div>
          <p>Interactive (click me)</p>
          <Toggle
            checked={dynamic}
            onChange={(e) => setDynamic(e.target.checked)}
          />
        </div>
      </div>
    );
  },
};
