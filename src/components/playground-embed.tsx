'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTheme } from 'next-themes';
import { ExternalLink, Maximize2, Minimize2, RefreshCw, Terminal } from 'lucide-react';

export interface PlaygroundEmbedProps {
  baseUrl?: string;
  accent?: string;
  height?: number;
}

const DEFAULT_PLAYGROUND_URL =
  process.env.NEXT_PUBLIC_V8_PLAYGROUND_URL || 'http://localhost:5173';

type ConnectionState = 'checking' | 'reachable' | 'unreachable';

export function PlaygroundEmbed({
  baseUrl = DEFAULT_PLAYGROUND_URL,
  accent = 'mauve',
  height = 680,
}: PlaygroundEmbedProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [connection, setConnection] = useState<ConnectionState>('checking');
  const [forceIframe, setForceIframe] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen]);

  const flavor = mounted && resolvedTheme === 'light' ? 'latte' : 'mocha';

  const normalizedBase = useMemo(() => baseUrl.replace(/\/+$/, ''), [baseUrl]);

  const embedUrl = useMemo(() => {
    const params = new URLSearchParams({
      embed: '1',
      flavor,
      accent,
    });
    return `${normalizedBase}/?${params.toString()}`;
  }, [normalizedBase, flavor, accent]);

  const standaloneUrl = useMemo(() => {
    const params = new URLSearchParams({
      flavor,
      accent,
    });
    return `${normalizedBase}/?${params.toString()}`;
  }, [normalizedBase, flavor, accent]);

  useEffect(() => {
    if (!mounted) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2200);
    setConnection('checking');

    fetch(normalizedBase, {
      mode: 'no-cors',
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(() => {
        window.clearTimeout(timer);
        setConnection('reachable');
      })
      .catch(() => {
        window.clearTimeout(timer);
        setConnection('unreachable');
      });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [mounted, normalizedBase, reloadNonce]);

  const showIframe = connection === 'reachable' || forceIframe;

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-[var(--ctp-crust)] p-3'
          : 'not-prose my-6 overflow-hidden rounded-xl border border-[var(--bp-line)] bg-[var(--ctp-mantle)] shadow-[var(--bp-elev-2)]'
      }
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
        style={{
          borderColor: 'var(--bp-line-soft)',
          background: 'var(--ctp-crust)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[var(--ctp-text)]">
            <Terminal className="size-3.5 text-[var(--ctp-accent)]" />
            <span>V8-wasm Playground</span>
          </span>
          <span className="bp-chip">{flavor}</span>
          <span className="bp-chip bp-chip-neutral">{accent}</span>
          {connection === 'checking' && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ctp-subtext0)]">
              <span className="bp-spin" />
              <span>Checking origin</span>
            </span>
          )}
          {connection === 'reachable' && (
            <span className="bp-chip bp-chip-ok">Connected</span>
          )}
          {connection === 'unreachable' && !forceIframe && (
            <span className="bp-chip bp-chip-neutral">Origin offline</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--bp-line)] bg-[var(--ctp-surface0)] px-2.5 font-mono text-[11px] font-semibold text-[var(--ctp-text)] transition-colors hover:border-[var(--ctp-accent)]"
            title="Reload playground"
          >
            <RefreshCw className="size-3.5" />
            <span>Reload</span>
          </button>

          <a
            href={standaloneUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--bp-line)] bg-[var(--ctp-surface0)] px-2.5 font-mono text-[11px] font-semibold text-[var(--ctp-text)] no-underline transition-colors hover:border-[var(--ctp-accent)]"
          >
            <ExternalLink className="size-3.5" />
            <span>Open tab</span>
          </a>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--bp-line)] bg-[var(--ctp-surface0)] px-2.5 font-mono text-[11px] font-semibold text-[var(--ctp-text)] transition-colors hover:border-[var(--ctp-accent)]"
            aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {fullscreen ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
            <span>{fullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {showIframe ? (
        <div
          className={fullscreen ? 'min-h-0 flex-1 overflow-hidden rounded-b-lg' : 'relative w-full'}
          style={fullscreen ? undefined : { height: `${height}px` }}
        >
          <iframe
            key={`${embedUrl}:${reloadNonce}`}
            src={embedUrl}
            title="V8-wasm Playground"
            className="h-full w-full border-0 bg-[var(--ctp-base)]"
            allow="cross-origin-isolated; clipboard-read; clipboard-write"
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-base font-bold text-[var(--ctp-text)]">
              Playground dev server not detected
            </h3>
            <p className="text-sm text-[var(--ctp-subtext0)]">
              Expected the V8-wasm playground at{' '}
              <code className="rounded bg-[var(--ctp-surface0)] px-1.5 py-0.5 text-xs text-[var(--ctp-text)]">
                {normalizedBase}
              </code>
            </p>
            <p className="text-sm text-[var(--ctp-subtext0)]">
              Start the local playground server or set{' '}
              <code className="rounded bg-[var(--ctp-surface0)] px-1.5 py-0.5 text-xs text-[var(--ctp-text)]">
                NEXT_PUBLIC_V8_PLAYGROUND_URL
              </code>{' '}
              to a hosted instance
            </p>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-[var(--bp-line-soft)] bg-[var(--ctp-crust)] p-3.5 font-mono text-xs leading-relaxed text-[var(--ctp-text)]">
            <code>{`cd tools/v8-playground\nbun install\nbun run dev -- --port 5173`}</code>
          </pre>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="bp-btn-primary"
            >
              <RefreshCw className="size-3.5" />
              <span>Retry connection</span>
            </button>

            <button
              type="button"
              onClick={() => setForceIframe(true)}
              className="bp-btn-secondary"
            >
              <span>Mount iframe anyway</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
