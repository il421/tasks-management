// Card.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  argTypes: {
    heading: { control: "text" },
    description: { control: "text" },
    variant: {
      control: "select",
      options: ["info", "success", "warning", "danger"],
    },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

// Default interactive story
export const Default: Story = {
  args: {
    heading: "Card Title",
    description: "This is a description for the card.",
    children: "Card content goes here.",
    variant: "info",
  },
};

// Showcase all states
export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gap: "1rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      }}
    >
      <Card
        heading="Info Card"
        description="This is an informational message."
        variant="info"
      >
        <button>Learn more</button>
      </Card>

      <Card
        heading="Success Card"
        description="Everything went smoothly!"
        variant="success"
      >
        <button>Celebrate</button>
      </Card>

      <Card
        heading="Warning Card"
        description="Be careful with this action."
        variant="warning"
      >
        <button>Proceed with caution</button>
      </Card>

      <Card
        heading="Danger Card"
        description="Something went wrong."
        variant="danger"
      >
        <button>Fix issue</button>
      </Card>
    </div>
  ),
};
