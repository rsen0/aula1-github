import type { Metadata } from "next";
import { site } from "@/lib/site";

export const shareImage = {
  url: new URL("/opengraph-image", site.url).href,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: site.name,
};

export function createMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      images: [shareImage],
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      images: [shareImage],
      card: "summary_large_image",
      title,
      description,
    },
  };
}
