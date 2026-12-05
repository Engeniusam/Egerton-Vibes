# Egerton Vibes

## Observability with Grafana Faro

The app is instrumented with the [Grafana Faro Web SDK](https://grafana.com/docs/grafana-cloud/monitor-applications/frontend-observability/) for Real User Monitoring (Grafana Frontend Observability app "Egerton Vibes").

- Faro is initialized in `src/faro.ts`, imported first in `src/main.tsx`.
- It uses `getWebInstrumentations()` (errors, console, Web Vitals, sessions, views) plus `TracingInstrumentation` for fetch/XHR tracing.
- The app version comes from `package.json`.
- Environment variables (optional):
  - `VITE_FARO_URL` overrides the collector URL (defaults to the Egerton Vibes collector).
  - `VITE_FARO_ENV` sets the environment (defaults to the Vite mode, i.e. `production` for builds).

Data shows up in Grafana Cloud under **Frontend Observability → Egerton Vibes**.
