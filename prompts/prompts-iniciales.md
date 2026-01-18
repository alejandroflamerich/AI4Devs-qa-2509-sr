# Prompt inicial y entregables

Qué se pidió:

- Integrar Playwright y crear pruebas E2E dentro de `/frontend` enfocadas en flujos críticos.
- Incluir evidencias (screenshots, trace) y reporte HTML.
- Crear `playwright/integration/position.spec.js` con al menos 2 escenarios "happy path".
- Añadir scripts en `package.json` para ejecutar tests y abrir el reporte.

Qué flujos E2E cubrí:

- `Positions page loads and can open a position` — Navega desde dashboard a Posiciones y abre un proceso.
- `Add a candidate and change phase by drag-and-drop (happy path)` — Crea un candidato vía UI y arrastra el candidato a otra fase (validaciones visibles).

Archivos creados / modificados (resumen):

- Modificados:
  - `frontend/src/components/CandidateCard.js` (agregado `data-testid` al card)
  - `frontend/src/components/Positions.tsx` (agregados `data-testid` a botones y wrapper)
  - `frontend/src/components/RecruiterDashboard.js` (agregados `data-testid` a botones)
  - `frontend/src/components/StageColumn.js` (agregado `data-testid` a header y body)
  - `frontend/src/components/AddCandidateForm.js` (agregados `data-testid` a inputs y submit)
  - `frontend/package.json` (scripts y `devDependencies.@playwright/test`)

- Añadidos:
  - `frontend/playwright.config.js` (configuración de Playwright con reporter HTML, trace, screenshots)
  - `frontend/playwright/integration/position.spec.js` (tests E2E principales)
  - `frontend/playwright/integration/login.spec.js` (test de navegación)
  - `prompts/prompts-iniciales.md` (este archivo)

Cómo ejecutar (requisitos previos):

- Tener `node` y `npm` instalados.
- Levantar el frontend en `http://localhost:3000` (por ejemplo `cd frontend && npm install && npm start`).
- Asegurarse que el backend (API) esté disponible en `http://localhost:3010` o ajustar `FRONTEND_URL` según corresponda.

Comandos útiles desde la carpeta `frontend`:

```bash
npm install
npx playwright install
npm run test:e2e        # corre los tests en modo headless
npm run test:e2e:ui     # corre los tests en modo headed
npm run test:e2e:report # abre el reporte HTML
```

Cómo abrir el reporte generado:

- Tras ejecutar `npm run test:e2e`, ejecutar:

```bash
npx playwright show-report frontend/playwright-report
```

Variables de entorno / Supuestos:

- `FRONTEND_URL` (opcional): base URL para las pruebas. Default: `http://localhost:3000`.
- Supongo que existen endpoints en `http://localhost:3010` para `positions` y `candidates` (el frontend ya los usa).
- Las pruebas crean un candidato vía UI; asumo que el backend acepta creación POST en `/candidates`.

Notas y siguientes pasos recomendados:

- Ejecutar `npm install` dentro de `frontend` para instalar `@playwright/test`.
- Revisar y ajustar selectores si cambian en el frontend productivo.
- Si se prefiere no tocar el código, se puede crear un adaptador (mocks) para controlar datos en tests.
