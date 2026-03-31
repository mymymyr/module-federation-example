import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

const app3Port = process.env.NODE_ENV === 'development' ? 3003 : 4003;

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
      remotes: {
        app3: `app3@http://localhost:${app3Port}/mf-manifest.json`,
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
