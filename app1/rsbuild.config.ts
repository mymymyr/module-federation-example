import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

const app2Port = process.env.NODE_ENV === 'development' ? 3002 : 4002;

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
      name: 'app1',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './App1Card': './src/components/App1Card.tsx',
      },
      remotes: {
        app2: `app2@http://localhost:${app2Port}/mf-manifest.json`,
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
    title: 'app1 remote',
  },
  dev: {
    assetPrefix: 'http://localhost:3001',
  },
  server: {
    strictPort: true,
    cors: {
      origin: ['http://localhost:3000', 'http://localhost:4000'],
    },
  },
});
