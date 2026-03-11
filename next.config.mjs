/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: "/Bluebook-Spinner",
  assetPrefix: "/Bluebook-Spinner/",
};

export default nextConfig;
