import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { sanitySettingsFromEnvironment } from "./app/sanity/config.ts";

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, process.cwd(), "");
  for (const [key, value] of Object.entries(environment)) {
    if (process.env[key] === undefined) process.env[key] = value;
  }
  const { projectId, dataset } = sanitySettingsFromEnvironment(process.env);

  return {
    define: {
      "process.env.SANITY_PROJECT_ID": JSON.stringify(projectId || ""),
      "process.env.SANITY_DATASET": JSON.stringify(dataset || "production"),
      "process.env.APP_ORIGIN": JSON.stringify(
        process.env.APP_ORIGIN || "http://localhost:5050",
      ),
      "process.env.PUBLIC_PLAUSIBLE_DOMAIN": JSON.stringify(
        process.env.PUBLIC_PLAUSIBLE_DOMAIN || "",
      ),
      "process.env.PUBLIC_PLAUSIBLE_SRC": JSON.stringify(
        process.env.PUBLIC_PLAUSIBLE_SRC || "",
      ),
    },
    plugins: [tailwindcss(), reactRouter()],
    resolve: { tsconfigPaths: true },
  };
});
