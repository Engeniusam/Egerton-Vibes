import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk';
import { TracingInstrumentation } from '@grafana/faro-web-tracing';
import { version } from '../package.json';

const DEFAULT_FARO_URL = 'https://faro-collector-prod-us-west-0.grafana.net/collect/e00c3afd591a323629bbee407ce3d57e';

export const faro = initializeFaro({
  url: import.meta.env.VITE_FARO_URL || DEFAULT_FARO_URL,
  app: {
    name: 'Egerton Vibes',
    version,
    environment: import.meta.env.VITE_FARO_ENV || import.meta.env.MODE || 'production',
  },
  instrumentations: [...getWebInstrumentations(), new TracingInstrumentation()],
});
