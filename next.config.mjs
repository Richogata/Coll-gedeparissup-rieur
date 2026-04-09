/** @type {import("next").NextConfig} */
const basePath = (process.env.NEXT_BASE_PATH || "").trim();
const normalizedBasePath =
  basePath && basePath !== "/"
    ? (basePath.startsWith("/") ? basePath : `/${basePath}`).replace(/\/+$/, "")
    : "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  ...(normalizedBasePath
    ? {
        // Useful for GitHub Pages or any hosting under a subpath, e.g. /my-site
        basePath: normalizedBasePath,
        assetPrefix: normalizedBasePath
      }
    : {}),
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/api/portraits/**"
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
        pathname: "/images"
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
        pathname: "/images/**"
      }
    ]
  }
};

export default nextConfig;
