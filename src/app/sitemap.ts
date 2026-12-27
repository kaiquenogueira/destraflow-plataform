import type { MetadataRoute } from "next";
import { platformBrand } from "@destraflow/brand";
import { guides } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", ...guides.map((guide) => guide.path), "/politica-de-privacidade", "/termos-de-uso",
    "/exclusao-de-dados", "/politica-de-reembolso",
  ].map((path) => ({ url: new URL(path, platformBrand.siteUrl).href }));
}
