import * as path from "node:path";
import { defineConfig } from "rspress/config";
import { lazyLoadPlugin } from "../../src/index";

export default defineConfig({
  plugins: [lazyLoadPlugin()],
  root: path.join(__dirname, "docs"),
  title: "My Site",
  themeConfig: {
    socialLinks: [
      {
        icon: "github",
        mode: "link",
        content: "https://github.com/web-infra-dev/rspress",
      },
    ],
  },
});
