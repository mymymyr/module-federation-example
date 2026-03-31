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
      name: 'app3',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './App3Card': './src/components/App3Card.tsx',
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
    title: 'app3 remote',
  },
  dev: {
    assetPrefix: 'http://localhost:3003',
  },
  server: {
    strictPort: true,
    cors: {
      origin: [
        'http://localhost:3000',
        'http://localhost:3004',
        'http://localhost:4000',
        'http://localhost:4004',
      ],
    },
  },
});
