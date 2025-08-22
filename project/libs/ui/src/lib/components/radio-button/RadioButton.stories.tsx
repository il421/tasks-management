import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { RadioButton } from "./RadioButton";

const meta: Meta<typeof RadioButton> = {
  title: "Components/RadioButton",
  component: RadioButton,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof RadioButton>;

// Default interactive story
export const Default: Story = {
  args: {
    label: "Option A",
    disabled: false,
    name: "group1",
  },
};

// Showcase group and all states
export const AllStates: Story = {
  render: () => {
    const [selected, setSelected] = useState("a");

    return (
      <div style={{ display: "grid", gap: "1rem" }}>
        <div>
          <p>Group Example</p>
          <RadioButton
            label="Option A"
            name="group"
            checked={selected === "a"}
            onChange={() => setSelected("a")}
          />
          <RadioButton
            label="Option B"
            name="group"
            checked={selected === "b"}
            onChange={() => setSelected("b")}
          />
          <RadioButton
            label="Option C"
            name="group"
            checked={selected === "c"}
            onChange={() => setSelected("c")}
          />
        </div>

        <div>
          <p>Disabled</p>
          <RadioButton label="Disabled" name="disabled" disabled />
          <RadioButton
            label="Disabled Checked"
            name="disabled"
            checked
            disabled
          />
        </div>
      </div>
    );
  },
};
