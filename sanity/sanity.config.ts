import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import project from "./schemas/project.js";

/**
 * Node-only import yok: Vite bu dosyayı tarayıcıda da çalıştırır.
 * Değerler: `sanity dev` / `sanity start` → `sanity/.env` + CLI ortamı.
 * (Kökteki .env.local yalnızca Next için; Studio için aynı ID’yi sanity/.env’de tutun.)
 */
const projectId = (
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.SANITY_STUDIO_API_PROJECT_ID ||
  ""
).trim();
const dataset = (process.env.SANITY_STUDIO_DATASET || "production").trim();

if (!projectId) {
  throw new Error(
    "Sanity Project ID yok. `sanity/.env` dosyasına SANITY_STUDIO_PROJECT_ID=... ekleyin. " +
      "Proje: https://www.sanity.io/manage"
  );
}

export default defineConfig({
  name: "fkb-admin",
  title: "FKB Admin",
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: {
    types: [project],
  },
});
