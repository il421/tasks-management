import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: [
    "../src/lib/**/*.mdx",
    "../src/lib/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
};

export default config;
