/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export for hosts like Surge, GitHub Pages, S3, etc.
  // Skipped on Vercel (which sets VERCEL=1 during builds): there the regular
  // Next.js build is served directly, so the result doesn't depend on the
  // project's Output Directory setting.
  output: process.env.VERCEL ? undefined : "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "api.microlink.io" },
      { protocol: "https", hostname: "iframe.ly" },
    ],
  },
  // Surge serves clean URLs without the trailing slash — this keeps anchor
  // links working and matches Surge's routing behavior.
  trailingSlash: true,
};

export default nextConfig;
