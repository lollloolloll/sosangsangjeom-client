import type { Preview } from "@storybook/react";
import "../src/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextRouter: {
      Provider: require("next/dist/shared/lib/app-router-context")
        .AppRouterContext.Provider,
    },
  },
};

export default preview;
