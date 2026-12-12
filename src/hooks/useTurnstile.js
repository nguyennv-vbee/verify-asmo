import { useCallback, useEffect, useRef, useState } from 'react';

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '').trim();

let scriptPromise = null;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.onload = () => {
        if (window.turnstile) resolve(window.turnstile);
        else {
          scriptPromise = null;
          reject(new Error('Turnstile API unavailable'));
        }
      };
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error('Failed to load Turnstile script'));
      };
      document.head.append(script);
    });
  }
  return scriptPromise;
}

/**
 * Cloudflare Turnstile hook for POST /api/public/verify.
 * When VITE_TURNSTILE_SITE_KEY is empty (e.g. local dev with CAPTCHA_ENABLED=false),
 * the widget is omitted and `ready` is true immediately.
 */
export function useTurnstile() {
  const enabled = Boolean(SITE_KEY);
  const [token, setToken] = useState(undefined);
  const [failed, setFailed] = useState(false);
  const [element, setElement] = useState(null);
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!enabled || !element) return undefined;
    let cancelled = false;

    loadTurnstile()
      .then((api) => {
        if (cancelled) return;
        setFailed(false);
        const id = api.render(element, {
          sitekey: SITE_KEY,
          language: 'vi',
          callback: (value) => setToken(value),
          'expired-callback': () => setToken(undefined),
          'error-callback': () => setToken(undefined),
        });
        widgetRef.current = { api, id };
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      const current = widgetRef.current;
      widgetRef.current = null;
      if (current?.api.remove) current.api.remove(current.id);
      else element.replaceChildren();
      setToken(undefined);
    };
  }, [enabled, element]);

  const reset = useCallback(() => {
    setToken(undefined);
    const current = widgetRef.current;
    if (current) current.api.reset(current.id);
  }, []);

  return {
    enabled,
    token: enabled ? token : undefined,
    ready: !enabled || Boolean(token),
    failed,
    containerRef: setElement,
    reset,
  };
}
