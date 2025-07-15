import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    domains: [
      "placehold.co",
      "i.pravatar.cc",
      "file.sosangsangjeom.com",
      "example.com",
    ],
  },
  eslint: {},

  webpack(config, options) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

module.exports = nextConfig;
