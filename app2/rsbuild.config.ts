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
      name: 'app2',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './App2Card': './src/components/App2Card.tsx',
        './App2Badge': './src/components/App2Badge.tsx',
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
    title: 'app2 remote',
  },
  dev: {
    assetPrefix: 'http://localhost:3002',
  },
  server: {
    strictPort: true,
    cors: {
      origin: [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:4000',
        'http://localhost:4001',
      ],
    },
  },
});
