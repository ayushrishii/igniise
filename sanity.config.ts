import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "igniise-editorial-office",
  title: "igniise editorial office",
  projectId: process.env.SANITY_PROJECT_ID || "not-configured",
  dataset: process.env.SANITY_DATASET || "production",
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
