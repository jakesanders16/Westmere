import type { MetaDescriptor } from "@tanstack/react-router";

export const SITE_ORIGIN = "https://westmerestrategygroup.com";
export const OG_IMAGE_PATH = "/og-image.jpg";
export const OG_IMAGE_URL = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;
export const OG_IMAGE_ALT = "Westmere Strategy Group, a New York City athlete and brand agency";

export const HOME_TITLE = "Westmere Strategy Group | Athletes x Brands";
export const HOME_DESCRIPTION =
  "New York City agency for athlete and brand partnerships, appearances, campaigns, and community activations.";

export const CEO_TITLE = "Jake Sanders | Founder & CEO, Westmere Strategy Group";
export const CEO_DESCRIPTION =
  "Jake Sanders is founder and CEO of Westmere Strategy Group in New York City, connecting athletes and brands through partnerships and promotions.";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).href;
}

export function pageHead({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile";
}): { meta: MetaDescriptor[]; links: Array<{ rel: string; href: string }> } {
  const url = absoluteUrl(path);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { property: "og:type", content: type },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Westmere Strategy Group",
  url: SITE_ORIGIN,
  email: "westmerestrategy@gmail.com",
  description: HOME_DESCRIPTION,
  slogan: "Make your next move. Build lasting momentum.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New York",
    addressRegion: "NY",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: "Jake Sanders",
    jobTitle: "Founder & CEO",
    url: absoluteUrl("/ceo"),
  },
};

export function personJsonLd(imagePath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jake Sanders",
    jobTitle: "Founder & CEO",
    url: absoluteUrl("/ceo"),
    image: absoluteUrl(imagePath),
    description:
      "Jake Sanders works across athlete marketing and brand growth in New York City, helping people and organizations clarify their story, reach the right audiences, and act on new opportunities.",
    worksFor: {
      "@type": "Organization",
      name: "Westmere Strategy Group",
      url: SITE_ORIGIN,
    },
  };
}
