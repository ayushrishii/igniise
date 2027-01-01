import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";
import { sanitySettingsFromEnvironment } from "./app/sanity/config";

const { projectId, dataset } = sanitySettingsFromEnvironment(process.env);

export default defineConfig({
  name: "igniise-editorial-office",
  title: "igniise editorial office",
  projectId: projectId || "not-configured",
  dataset: dataset || "production",
  basePath: "/studio",
  plugins: [
    structureTool(),
    presentationTool({
      previewUrl: {
        initial: process.env.APP_ORIGIN || "http://localhost:5050",
        previewMode: {
          enable: "/api/preview/enable",
          disable: "/api/preview/disable",
        },
      },
    }),
  ],
  schema: { types: schemaTypes },
});
