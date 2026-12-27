import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  define: {
    "process.env.SANITY_PROJECT_ID": JSON.stringify(
      process.env.SANITY_PROJECT_ID || "",
    ),
    "process.env.SANITY_DATASET": JSON.stringify(
      process.env.SANITY_DATASET || "production",
    ),
    "process.env.APP_ORIGIN": JSON.stringify(
      process.env.APP_ORIGIN || "http://localhost:5050",
    ),
  },
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
});
