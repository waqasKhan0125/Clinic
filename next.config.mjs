/** @type {import('next').NextConfig} */
// Static export for GitHub Pages (repo: waqasKhan0125/Clinic).
// Served from https://waqaskhan0125.github.io/Clinic/ so all routes and
// _next assets must be prefixed with the /Clinic basePath.
// Override with NEXT_PUBLIC_BASE_PATH="" for a root-domain deployment.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Clinic";

const nextConfig = {
  output: "export",
  basePath,
  // basePath already prefixes _next static assets; assetPrefix is only
  // needed for a separate CDN origin, so it is intentionally not set
  // (setting it to basePath would double-prefix asset URLs).
  trailingSlash: true,
  images: {
    // Required for static export: no Next.js image optimization server.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
