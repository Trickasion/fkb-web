import "server-only";

import { createClient, type SanityClient } from "next-sanity";
import { getSanityClientOptions, isSanityConfigured } from "./sanity.config";

const opts = getSanityClientOptions();
export { isSanityConfigured };
export const client: SanityClient | null = opts ? createClient(opts) : null;
