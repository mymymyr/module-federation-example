import { loadRemote } from '@module-federation/enhanced/runtime';
import { lazy, type ComponentType } from 'react';

export function resolveRemoteComponent<TProps>(module: unknown): ComponentType<TProps> {
  if (module && typeof module === 'object' && 'default' in module) {
    return module.default as ComponentType<TProps>;
  }

  return module as ComponentType<TProps>;
}

export function loadRemoteComponent<TProps>(id: string) {
  return lazy(async () => {
    const module = await loadRemote(id);

    return {
      default: resolveRemoteComponent<TProps>(module),
    };
  });
}
