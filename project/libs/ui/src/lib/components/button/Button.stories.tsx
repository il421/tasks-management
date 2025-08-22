// Button.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    children: { control: "text" },
    disabled: { control: "boolean" },
    asLink: { control: "boolean" },
    onClick: { action: "clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Default interactive story
export const Default: Story = {
  args: {
    children: "Click me",
    disabled: false,
    asLink: false,
  },
};

// Showcase all states
export const AllStates: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", width: "200px" }}>
      <div>
        <p>Default</p>
        <Button>Default</Button>
      </div>
      <div>
        <p>Hover / Active (try interact)</p>
        <Button>Hover Me</Button>
      </div>
      <div>
        <p>Disabled</p>
        <Button disabled>Disabled</Button>
      </div>
      <div>
        <p>As Link</p>
        <Button asLink>As Link</Button>
      </div>
      <div>
        <p>As Link Disabled</p>
        <Button asLink disabled>
          Link Disabled
        </Button>
      </div>
    </div>
  ),
};
