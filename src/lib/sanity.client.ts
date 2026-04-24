/**
 * Yalnızca istemci bileşenlerinden import edin (ProjectGallery vb.).
 * Sunucu için `sanity.server` kullanın; karıştırmayın — RSC/Webpack hatası önlenir.
 */
import imageUrlBuilder from "@sanity/image-url";
import { createClient, type SanityClient } from "next-sanity";
import { getSanityClientOptions, isSanityConfigured } from "./sanity.config";

const opts = getSanityClientOptions();
export { isSanityConfigured };
export const client: SanityClient | null = opts ? createClient(opts) : null;

const builder = opts
  ? imageUrlBuilder({ projectId: opts.projectId, dataset: opts.dataset })
  : null;

export function urlFor(source: Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0]) {
  if (!builder) {
    throw new Error("Sanity yapılandırılmamış: NEXT_PUBLIC_SANITY_PROJECT_ID eksik.");
  }
  return builder.image(source);
}
