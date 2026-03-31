import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

const app1Port = process.env.NODE_ENV === 'development' ? 3001 : 4001;
const app2Port = process.env.NODE_ENV === 'development' ? 3002 : 4002;
const app3Port = process.env.NODE_ENV === 'development' ? 3003 : 4003;
const app4Port = process.env.NODE_ENV === 'development' ? 3004 : 4004;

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
      name: 'host',
      remotes: {
        app1: `app1@http://localhost:${app1Port}/mf-manifest.json`,
        app2: `app2@http://localhost:${app2Port}/mf-manifest.json`,
        app3: `app3@http://localhost:${app3Port}/mf-manifest.json`,
        app4: `app4@http://localhost:${app4Port}/mf-manifest.json`,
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
    title: 'Host',
  },
  dev: {
    assetPrefix: 'http://localhost:3000',
  },
  server: {
    strictPort: true,
  },
});
