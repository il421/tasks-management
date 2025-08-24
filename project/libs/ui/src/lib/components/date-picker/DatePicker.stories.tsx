import type { Meta, StoryObj } from "@storybook/react";
import { DatePicker } from "./DatePicker";

const meta: Meta<typeof DatePicker> = {
  title: "Components/DatePicker",
  component: DatePicker,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
    min: { control: "text" },
    max: { control: "text" },
    value: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  args: {
    label: "Due date",
    placeholder: "YYYY-MM-DD",
  },
};

export const WithMinMax: Story = {
  args: {
    label: "Select within range",
    min: "2025-01-01",
    max: "2025-12-31",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
};
