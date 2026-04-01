import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

const shared = {
  react: {
    singleton: true,
    allowNodeModulesSuffixMatch: true,
  },
  'react-dom': {
    singleton: true,
    allowNodeModulesSuffixMatch: true,
  },
};

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'app4',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './App4Card': './src/components/App4Card.tsx',
      },
      shared,
    }),
  ],
  source: {
    entry: {
      index: './src/index.ts',
    },
  },
  html: {
    title: 'app4 remote',
  },
  dev: {
    assetPrefix: 'http://localhost:3004',
  },
  server: {
    strictPort: true,
    cors: {
      origin: ['http://localhost:3000', 'http://localhost:4000'],
    },
  },
});
