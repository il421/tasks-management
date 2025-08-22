import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: ["primary", "success", "warning", "danger"],
    },
    asLink: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Default interactive story
export const Default: Story = {
  args: {
    children: "Click me",
    variant: "primary",
    asLink: false,
    disabled: false,
  },
};

// Showcase all variants
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", maxWidth: "700px" }}>
      <div>
        <p>Normal Buttons</p>
        <div style={{ display: "flex", gap: 8 }}>
          <Button variant="primary">Primary</Button>
          <Button variant="success">Success</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </div>

      <div>
        <p>Disabled Buttons</p>
        <Button variant="primary" disabled>
          Primary Disabled
        </Button>
      </div>

      <div>
        <p>As Link Buttons</p>
        <Button variant="primary" asLink>
          Primary Link
        </Button>
      </div>

      <div>
        <p>Disabled As Link Buttons</p>
        <Button variant="primary" asLink disabled>
          Primary Link Disabled
        </Button>
      </div>
    </div>
  ),
};
