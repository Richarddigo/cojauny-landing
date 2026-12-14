# Cojauny Landing

Sitio público de Cojauny. Presenta la aplicación para coordinar el transporte
terrestre con pasajeros del mismo vuelo y reúne la lista de espera, el soporte,
las guías de llegada y las políticas del producto. Está escrito con Next.js,
next-intl y Tailwind CSS. [Dependencias y comandos](package.json).

## Desarrollo local

Usa la última actualización de Node.js 22 LTS (como mínimo 22.13) e instala las
dependencias del lockfile. [Workflow de calidad](.github/workflows/quality.yml) ·
[Lockfile](package-lock.json).

```sh
npm ci
npm run dev
```

Abre `http://localhost:3000/es`. Las rutas canónicas de la portada son `/` en
inglés y `/es`, `/de` y `/fr` en español, alemán y francés. La detección de idioma
está activada, por lo que la raíz puede redirigir según la preferencia del
navegador. El mismo patrón se aplica a `/support` y a sus variantes localizadas.
[Configuración de idiomas](src/i18n/routing.ts).

## Validación local

Ejecuta `npm run docs:check` para comprobar enlaces y anclas locales en
`README.md`, `AGENTS.md`, `SECURITY.md`, las guías activas de `docs/` y
la plantilla editorial del blog. El comando comprueba también los nombres
usados con `npm run`, las rutas a scripts Node y tsx, el disparador
`workflow_dispatch` como único evento en los workflows versionados y
`git.deploymentEnabled: false` en `vercel.json`.
[Verificador local](scripts/check-docs.mjs).

Si editas una traducción, compara el texto TypeScript con el bloque
correspondiente del catálogo JSON y abre la página local en los idiomas
afectados. [Cómo revisar una edición](docs/content.md#revisar-una-edición).

```sh
npm run lint
npm run type-check
npm run test:ci -- --runInBand
```

Para verificar la navegación y la accesibilidad sobre el build optimizado,
instala Chromium para Playwright y arranca el servidor local de producción.
Usa `localhost` en el servidor y en Playwright para que las reescrituras de
idioma mantengan el mismo origen.

```sh
npx playwright install chromium
npm run build
npm run start -- --hostname localhost --port 3000
```

Con el servidor en marcha, ejecuta en otra terminal las pruebas de portada,
soporte y formularios. Playwright usa los perfiles `chromium` (Chrome de
escritorio) y `mobile` (Pixel 5).

```sh
PLAYWRIGHT_BASE_URL=http://localhost:3000 npm run test:e2e -- --workers=1 \
  landing.locales.spec.ts accessibility.spec.ts menu.focus.spec.ts \
  menu.spec.ts language.switcher.spec.ts support.spec.ts forms.native-submission.spec.ts
```

Las pruebas de formularios usan datos sintéticos. Antes de que React active los
formularios, comprueban que el navegador bloquea el envío y conserva la URL.
Después, revisan la validación y verifican un único `POST` interceptado por
formulario. La entrega de correo y la disponibilidad de los proveedores se
comprueban en el entorno correspondiente.
[Configuración de Playwright](e2e/playwright.config.ts) ·
[Pruebas de formularios](e2e/tests/forms.native-submission.spec.ts).

## Guías del repositorio

- [Contenido y traducciones](docs/content.md). Fuentes del texto público,
  rutas, blog y comprobaciones editoriales.
- [Operación y validación externa](docs/operations.md). Preparación del entorno,
  formularios, consentimiento y cola de correo.
- [Reglas de ejecución alojada](AGENTS.md). Política del propietario para
  GitHub Actions y cambios remotos.
- [Avisos de seguridad](SECURITY.md). Cómo comunicar un problema de forma privada.

## Historial y evidencias

- [Publicación del soporte y validación de seguridad de noviembre de 2026](tareas/support-publication-security-20261106.md).
- [Validación local del primer candidato editorial](tareas/evidence/landing-editorial-local-20261116.json).
- [Validación local del diseño con la marca original](tareas/evidence/landing-brand-restoration-local-20261116.json).
- [Auditoría de septiembre de 2026 e índice del primer lote del blog](tareas/tareas-00.md).
