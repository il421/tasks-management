import "../src/lib/global-styles/variables.css";
import { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: { expanded: true }, // expands Controls panel by default
    options: {
      showPanel: true, // makes sure the addon panel is visible
    },
  },
};

export default preview;
