import { defineCliConfig } from "sanity/cli";
import { sanitySettingsFromEnvironment } from "./app/sanity/config";

const { projectId, dataset } = sanitySettingsFromEnvironment(process.env);

export default defineCliConfig({
  api: {
    projectId: projectId || "not-configured",
    dataset: dataset || "production",
  },
});
