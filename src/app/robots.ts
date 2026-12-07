import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/report/", "/proposal/"],
    },
    sitemap: "https://realgooddenver.com/sitemap.xml",
  };
}
