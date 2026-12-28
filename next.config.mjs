/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Image imports resolve to plain URL strings (used directly in <img src>), see webpack rule below.
  images: { disableStaticImages: true },
  // Always send title/description/canonical in <head>, for every visitor and crawler.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [{ source: "/events", destination: "/blog", permanent: true }];
  },
  webpack(config, { isServer }) {
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|webp|avif|svg)$/i,
      type: "asset/resource",
      generator: {
        filename: "static/media/[name].[hash:8][ext]",
        publicPath: "/_next/",
        emit: !isServer,
      },
    });
    return config;
  },
};

export default nextConfig;
