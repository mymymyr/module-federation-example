# Rsbuild + Module Federation 2.0

Три независимых приложения на `TypeScript`, `React`, `Rsbuild` и `npm workspaces`:

- `host` загружает `app1` и `app2`
- `host` загружает `app3` и `app4` через runtime API `loadRemote`
- `app1` загружает `app2`
- `app4` загружает `app3` через `loadRemote`
- `app1` и `app2` публикуют React-компоненты, а не монтируют отдельные React-приложения
- `app3` и `app4` тоже публикуют React-компоненты и принимают props

## Команды

```bash
npm install
npm run dev
npm run build
npm run preview
```

Локальные dev-серверы:

- `host`: `http://localhost:3000`
- `app1`: `http://localhost:3001`
- `app2`: `http://localhost:3002`
- `app3`: `http://localhost:3003`
- `app4`: `http://localhost:3004`

## Архитектура

- Module Federation 2.0 подключен через `@module-federation/rsbuild-plugin`
- remotes подключаются через `mf-manifest.json`, чтобы сохранить поддержку type hints и dev tooling
- `react` и `react-dom` расшарены как singleton с `allowNodeModulesSuffixMatch`, чтобы в workspace-окружении не появлялись дубли React
- для `app3` и `app4` хост использует runtime API `loadRemote`, а `app4` использует тот же подход для загрузки `app3`
- HMR для локальных модулей обрабатывает `Rsbuild`, изменения в remote-компонентах подхватываются через dev-режим Module Federation и обновление consumer/runtime
