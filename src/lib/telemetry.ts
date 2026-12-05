export interface TelemetryEvent {
  timestamp: string;
  type: 'page_view' | 'event' | 'measurement' | 'error';
  name: string;
  attributes: Record<string, string | number | boolean>;
}

interface FaroConfig {
  collectorUrl?: string;
  appName: string;
  environment: string;
}

declare global {
  interface Window {
    __NAK_VEGAS_FARO_BUFFER__?: TelemetryEvent[];
  }
}

const config: FaroConfig = {
  collectorUrl: import.meta.env.VITE_FARO_COLLECTOR_URL || undefined,
  appName: import.meta.env.VITE_APP_NAME || 'nak-vegas-web',
  environment: import.meta.env.VITE_APP_ENV || (import.meta.env.DEV ? 'development' : 'production'),
};

const MAX_BUFFER = 50;
let initialized = false;

function pushEvent(event: TelemetryEvent): void {
  if (typeof window === 'undefined') return;
  if (!window.__NAK_VEGAS_FARO_BUFFER__) {
    window.__NAK_VEGAS_FARO_BUFFER__ = [];
  }
  window.__NAK_VEGAS_FARO_BUFFER__.unshift(event);
  if (window.__NAK_VEGAS_FARO_BUFFER__.length > MAX_BUFFER) {
    window.__NAK_VEGAS_FARO_BUFFER__.pop();
  }

  if (config.collectorUrl && typeof navigator.sendBeacon === 'function') {
    try {
      const payload = JSON.stringify({
        meta: {
          app: {
            name: config.appName,
            environment: config.environment,
          },
          page: {
            url: window.location.href,
          },
        },
        events: [event],
      });
      navigator.sendBeacon(config.collectorUrl, new Blob([payload], { type: 'application/json' }));
    } catch {
      // Silently drop beacon transport failure so UX is never disrupted
    }
  }
}

export function trackPageView(page: string, attributes: Record<string, string | number | boolean> = {}): void {
  pushEvent({
    timestamp: new Date().toISOString(),
    type: 'page_view',
    name: `view_${page}`,
    attributes: {
      page,
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 0,
      ...attributes,
    },
  });
}

export function trackEvent(name: string, attributes: Record<string, string | number | boolean> = {}): void {
  pushEvent({
    timestamp: new Date().toISOString(),
    type: 'event',
    name,
    attributes,
  });
}

export function trackMeasurement(metricName: string, valueMs: number): void {
  pushEvent({
    timestamp: new Date().toISOString(),
    type: 'measurement',
    name: metricName,
    attributes: {
      valueMs: Math.round(valueMs),
    },
  });
}

export function trackError(error: unknown, context = 'runtime'): void {
  const message = error instanceof Error ? error.message : String(error);
  pushEvent({
    timestamp: new Date().toISOString(),
    type: 'error',
    name: 'ui_error',
    attributes: {
      context,
      message: message.slice(0, 240),
    },
  });
}

export function initFaroTelemetry(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  window.addEventListener('error', (event) => {
    trackError(event.error || event.message, 'window_error');
  });

  window.addEventListener('unhandledrejection', (event) => {
    trackError(event.reason, 'unhandled_promise');
  });

  if (typeof PerformanceObserver !== 'undefined') {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          trackMeasurement('web_vital_lcp', last.startTime);
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      // PerformanceObserver entry type unsupported in current browser
    }
  }
}
