import { registerRemotes } from '@module-federation/enhanced/runtime';

type RuntimeRegistry = {
  [key: string]: boolean | undefined;
};

function getRegistry() {
  const state = globalThis as typeof globalThis & {
    __mfRuntimeRegistrations__?: RuntimeRegistry;
  };

  if (!state.__mfRuntimeRegistrations__) {
    state.__mfRuntimeRegistrations__ = {};
  }

  return state.__mfRuntimeRegistrations__;
}

function isPreviewPort() {
  if (typeof window === 'undefined') {
    return false;
  }

  return Number(window.location.port) >= 4000;
}

function getPort(devPort: number, previewPort: number) {
  return isPreviewPort() ? previewPort : devPort;
}

export function registerHostRemotes() {
  const registry = getRegistry();

  if (registry.host) {
    return;
  }

  registerRemotes([
    {
      name: 'app1',
      entry: `http://localhost:${getPort(3001, 4001)}/mf-manifest.json`,
    },
    {
      name: 'app2',
      entry: `http://localhost:${getPort(3002, 4002)}/mf-manifest.json`,
    },
    {
      name: 'app3',
      entry: `http://localhost:${getPort(3003, 4003)}/mf-manifest.json`,
    },
    {
      name: 'app4',
      entry: `http://localhost:${getPort(3004, 4004)}/mf-manifest.json`,
    },
  ]);

  registry.host = true;
}
