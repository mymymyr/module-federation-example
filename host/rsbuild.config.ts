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
      name: 'host',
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
