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
    return 3003;
  }

  return Number(window.location.port) >= 4000 ? 4003 : 3003;
}

export function registerApp4Remotes() {
  const registry = getRegistry();

  if (registry.app4) {
    return;
  }

  registerRemotes([
    {
      name: 'app3',
      entry: `http://localhost:${getRemotePort()}/mf-manifest.json`,
    },
  ]);

  registry.app4 = true;
}
