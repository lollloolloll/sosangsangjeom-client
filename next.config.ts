import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    domains: [
      "placehold.co",
      "i.pravatar.cc",
      "file.sosangsangjeom.com",
      "example.com",
      "octapi.lxzin.com",
    ],
  },
  eslint: {},

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

module.exports = nextConfig;
