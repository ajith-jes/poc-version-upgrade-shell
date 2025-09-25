import type { NextConfig } from "next";
const NextFederationPlugin = require('@module-federation/nextjs-mf');
const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  optimization: {
    runtimeChunk: true
  },
  env: {
    CARD_APP: process.env.CARD_APP,
  },
  webpack(config, options) {
    const { isServer } = options;
    const location = isServer ? 'ssr' : 'chunks'
    const cards = `cards@${process.env.CARD_APP}/_next/static/${location}/remoteEntry.js`;

    config.plugins.push(
      new NextFederationPlugin({
        name: 'shell',
        remotes: {
          cards: cards
        },

        filename: `static/${location}/remoteEntry.js`,
        exposes: {
        },
        extraOptions: {
          exposePages: true,
        },
        shared: {},

      })
    );
    config.resolve.fallback = {
      fs: false, // Or require.resolve('browserify-fs') for a polyfill
    };

    return config;
  },
};

export default nextConfig;
