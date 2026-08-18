// CMS server-side fetch helper.
// In dev, uses CMS_API_URL env var (defaults to http://localhost:8787).
// In prod, uses the CMS Cloudflare service binding when available.

import {
  createCmsClient,
  type CmsFetcher,
  type CmsClient,
} from "@content-software/client";
import { getRequestEvent } from "solid-js/web";

export type {
  CmsFetcher,
  CmsClient,
  CollectionDocItem,
  CollectionListResponse,
  DerivedDoc,
  DocCardData,
  DocFormat,
  HastNode,
  HastRoot,
  SearchResponse,
  TaxonomyResponse,
  TaxonomyTerm,
} from "@content-software/client";
export { createCmsClient, CmsClientError } from "@content-software/client";

const CMS_BASE =
  (typeof process !== "undefined" && process.env.CMS_API_URL) ||
  "http://localhost:8787";

export function getCmsBinding(): CmsFetcher | undefined {
  return getRequestEvent()?.nativeEvent?.context?._platform?.cloudflare?.env
    ?.CMS as CmsFetcher | undefined;
}

/** Request-scoped typed CMS client (binding in prod, HTTP in dev). */
export function getCmsClient(): CmsClient {
  return createCmsClient({
    binding: getCmsBinding(),
    baseUrl: CMS_BASE,
  });
}

/** Low-level passthrough; prefer `getCmsClient()` typed methods. */
export async function cmsGet<T = unknown>(path: string): Promise<T> {
  return getCmsClient().request<T>(path);
}
