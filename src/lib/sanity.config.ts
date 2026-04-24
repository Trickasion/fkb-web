/** Sunucu ve tarayıcıda aynı ortam değişkenleri; yan etki yok. */
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2024-04-24";

export const isSanityConfigured = Boolean(projectId);

export function getSanityClientOptions() {
  if (!projectId) return null;
  const token = process.env.SANITY_API_READ_TOKEN?.trim();
  return {
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
    /* Gizli (private) dataset: manage.sanity.io → API → Read token; istemciye verme. */
    ...(token ? { token, perspective: "published" as const } : {}),
  } as const;
}
