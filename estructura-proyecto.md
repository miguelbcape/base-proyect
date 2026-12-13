# Estructura definitiva del proyecto — `sass`

## Decisión

Separar las **aplicaciones ejecutables** de los **paquetes compartidos**, en un monorepo gestionado con **pnpm + Turborepo**.

## Árbol de directorios

```text
sass/
│
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── common/
│   │   │   ├── config/
│   │   │   ├── database/
│   │   │   ├── modules/
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── test/
│   │   ├── package.json
│   │   ├── nest-cli.json
│   │   ├── tsconfig.json
│   │   └── tsconfig.build.json
│   │
│   └── web/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/
│       │   ├── features/
│       │   ├── hooks/
│       │   ├── layouts/
│       │   ├── lib/
│       │   ├── pages/
│       │   ├── routes/
│       │   ├── services/
│       │   ├── styles/
│       │   ├── types/
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
│
├── packages/
│   ├── shared/
│   │   └── package.json
│   │
│   ├── typescript-config/
│   │   └── package.json
│   │
│   └── eslint-config/
│       └── package.json
│
├── infrastructure/
│   └── docker/
│       └── docker-compose.yml
│
├── .env
├── .env.example
├── .gitignore
├── .npmrc
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
└── turbo.json
```

## Responsabilidad de cada directorio

| Directorio | Responsabilidad |
| --- | --- |
| `apps/api` | API REST con NestJS. |
| `apps/web` | Aplicación React con Vite. |
| `packages/shared` | Tipos, interfaces y utilidades compartidas. |
| `packages/typescript-config` | Configuraciones TypeScript. |
| `packages/eslint-config` | Reglas de ESLint compartidas. |
| `infrastructure/docker` | PostgreSQL, Redis y futuros servicios. |

## Principio rector

No vamos a crear paquetes compartidos innecesarios. Los agregaremos conforme aparezcan necesidades reales.

Esto aplica a:

- Nuevos paquetes dentro de `packages/` (p. ej. `ui`, `utils`, `api-client`).
- Nuevos directorios dentro de `apps/*/src/`.
- Nuevos servicios en `infrastructure/docker/`.

## Notas de adopción

- El monorepo se orquesta con Turborepo (`turbo.json`) y se resuelve con pnpm workspaces (`pnpm-workspace.yaml`).
- Las variables de entorno viven en la raíz (`.env`, `.env.example`) y se consumen desde cada app según necesidad.
- La configuración de TypeScript y ESLint se centraliza en `packages/*` para evitar duplicación entre `apps/api` y `apps/web`.
