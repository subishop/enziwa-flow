import { defineConfig } from "astro/config";
import { assetVersionsIntegration } from "./tools/asset_versions.mjs";

export default defineConfig({
  site: "https://houseofenziwa.com",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [assetVersionsIntegration()],
});
