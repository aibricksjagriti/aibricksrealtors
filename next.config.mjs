import { AD_LANDING_REDIRECTS } from "./lib/data/adLandingPages.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve search-engine crawlers a fully blocking render (no streamed
  // loading shell) so notFound() in generateMetadata returns a real
  // HTTP 404 instead of a streamed 200 "soft 404".
  htmlLimitedBots:
    /Googlebot|Google-InspectionTool|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Applebot|facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|Mediapartners-Google|AdsBot-Google/i,
  // Belt and braces for private areas: robots.txt already disallows them, but
  // a linked URL can still be indexed without a crawl. X-Robots-Tag keeps them
  // out of search even then.
  async redirects() {
    return AD_LANDING_REDIRECTS;
  },
  async headers() {
    return ["/admin", "/admin/:path*", "/dashboard", "/dashboard/:path*"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
  images: {
    // Vercel's image optimizer quota is exhausted: any size not already cached
    // returns 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED, which showed up as
    // blank property photos on phones (phone widths were the uncached ones).
    // Serve images straight from storage instead. Remove this only after
    // upgrading the Vercel plan or moving to a custom image loader.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
    ],
  },
};

export default nextConfig;
