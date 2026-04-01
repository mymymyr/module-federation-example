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

function getRemotePort() {
  if (typeof window === 'undefined') {
    return 3002;
  }

  return Number(window.location.port) >= 4000 ? 4002 : 3002;
}

export function registerApp1Remotes() {
  const registry = getRegistry();

  if (registry.app1) {
    return;
  }

  registerRemotes([
    {
      name: 'app2',
      entry: `http://localhost:${getRemotePort()}/mf-manifest.json`,
    },
  ]);

  registry.app1 = true;
}
