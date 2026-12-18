import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  ExternalLink,
  Gamepad2,
  Gauge,
  Layers,
  Terminal,
} from 'lucide-react';
import { baseOptions } from '@/lib/layout.shared';

const PLAYGROUND_URL =
  process.env.NEXT_PUBLIC_V8_PLAYGROUND_URL || 'https://playground.browserports.com';

const V8_HIGHLIGHTS = [
  {
    label: 'Octane 2.0 (Round 9)',
    value: '+10.2% vs R8',
    detail: '3.17× vs native Chrome 159 · 2.88× peak CLI',
  },
  {
    label: 'Structured Maglev',
    value: '100.0%',
    detail: '2,048 / 2,048 Octane compiles + EH · 0 poisons',
  },
  {
    label: 'Release Wasm Size',
    value: '33.1 MiB',
    detail: '-10.0% smaller vs Round 6 (34.71 MB)',
  },
  {
    label: 'API Coverage',
    value: '13 Modules',
    detail: '12/12 API tests · TypeDoc from V8 headers',
  },
];

const V8_PILLARS = [
  {
    icon: Cpu,
    title: 'Multi-Tier Wasm JIT',
    description:
      'Compiles JavaScript inside WebAssembly across Ignition, Maglev structured CFG, TurboFan (Beyond Relooper), and SIMD128 RegExp — targeting real WebAssembly instructions with no interpreter-only ceiling.',
    href: '/docs/architecture',
    cta: 'Read architecture',
  },
  {
    icon: Layers,
    title: 'Typed V8 Embedder API',
    description:
      'Drive isolates, contexts, templates, objects, microtasks, inspector sessions, and JSC-compatible shims directly from TypeScript via @browser-ports/v8-wasm.',
    href: '/docs/api',
    cta: 'Browse API reference',
  },
  {
    icon: Terminal,
    title: 'Live In-Browser Playground',
    description:
      'Execute scripts side-by-side against your host browser engine, inspect generated WebAssembly disassembly, and step through tier-up and deopt pipelines live.',
    href: '/docs/playground',
    cta: 'Open playground',
  },
  {
    icon: Gauge,
    title: 'Measured Benchmarks',
    description:
      'Full 17-suite Octane 2.0 results comparing concurrent in-browser JIT, 100% structured Maglev, 8-param JS ABI, and native Chrome V8 on the Round 9 release binary.',
    href: '/docs/benchmarks',
    cta: 'View benchmarks',
  },
];

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {/* Hero */}
        <section
          className="relative overflow-hidden rounded-2xl border p-7 sm:p-10 lg:p-12"
          style={{
            background:
              'radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--ctp-accent) 14%, transparent), transparent 60%), linear-gradient(180deg, var(--ctp-mantle), var(--ctp-crust))',
            borderColor: 'var(--bp-line)',
            boxShadow: 'inset 0 1px 0 var(--bp-bevel-top), var(--bp-elev-2)',
          }}
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bp-chip">V8-wasm</span>
              <span className="bp-chip bp-chip-ok">Round 9 Live</span>
              <span className="bp-chip bp-chip-neutral">WebAssembly JIT</span>
            </div>

            <div className="max-w-3xl space-y-4">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--ctp-text)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                Full V8 JIT compilation, running inside WebAssembly.
              </h1>
              <p className="text-base leading-relaxed text-[var(--ctp-subtext0)] sm:text-lg">
                Real JavaScript execution inside a sandboxed WebAssembly module — with Ignition,
                structured-CFG Maglev, TurboFan, and a full TypeScript embedder API built from
                upstream V8.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/docs" className="bp-btn-primary">
                <BookOpen className="size-4" />
                <span>Read V8-wasm Docs</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/docs/playground" className="bp-btn-secondary">
                <Terminal className="size-4 text-[var(--ctp-accent)]" />
                <span>Try Live Playground</span>
              </Link>
              <a
                href="https://stellite.games"
                target="_blank"
                rel="noreferrer"
                className="bp-btn-secondary"
              >
                <Gamepad2 className="size-4 text-[var(--ctp-sky)]" />
                <span>Visit Stellite</span>
                <ExternalLink className="size-3.5 opacity-75" />
              </a>
            </div>
          </div>

          {/* Metrics strip */}
          <div
            className="mt-8 grid gap-3 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4"
            style={{ borderColor: 'var(--bp-line-soft)' }}
          >
            {V8_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border px-4 py-3.5"
                style={{
                  background: 'color-mix(in srgb, var(--ctp-base) 72%, transparent)',
                  borderColor: 'var(--bp-line-soft)',
                }}
              >
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ctp-subtext0)]">
                  {stat.label}
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-[var(--ctp-text)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-[var(--ctp-subtext0)]">{stat.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Two Projects: V8-wasm & Stellite */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold text-[var(--ctp-text)] sm:text-3xl">
              Live Projects
            </h2>
            <p className="text-sm text-[var(--ctp-subtext0)] sm:text-base">
              Two active projects shipping today.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* V8-wasm card */}
            <div
              className="flex flex-col justify-between gap-6 rounded-2xl border p-6"
              style={{
                background: 'var(--ctp-mantle)',
                borderColor: 'color-mix(in srgb, var(--ctp-accent) 42%, var(--bp-line))',
                boxShadow: 'inset 0 1px 0 var(--bp-bevel-top)',
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-[var(--ctp-text)]">
                    <Cpu className="size-5 text-[var(--ctp-accent)]" />
                    V8-wasm
                  </span>
                  <span className="bp-chip">Open Source</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ctp-subtext0)]">
                  A WebAssembly backend and runtime for V8 that emits real WebAssembly functions at
                  runtime from Ignition, Maglev, TurboFan, and Irregexp, exposed through an
                  ergonomic TypeScript API and an interactive browser playground.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link href="/docs" className="bp-btn-primary">
                  <span>Documentation</span>
                  <ArrowRight className="size-4" />
                </Link>
                <a
                  href={PLAYGROUND_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="bp-btn-secondary"
                >
                  <span>Standalone Playground</span>
                  <ExternalLink className="size-3.5 opacity-75" />
                </a>
                <a
                  href="https://github.com/BrowserPorts/v8-wasm"
                  target="_blank"
                  rel="noreferrer"
                  className="bp-btn-secondary"
                >
                  <span>GitHub</span>
                  <ExternalLink className="size-3.5 opacity-75" />
                </a>
              </div>
            </div>

            {/* Stellite card */}
            <div
              className="flex flex-col justify-between gap-6 rounded-2xl border p-6"
              style={{
                background: 'var(--ctp-mantle)',
                borderColor: 'color-mix(in srgb, var(--ctp-sky) 40%, var(--bp-line))',
                boxShadow: 'inset 0 1px 0 var(--bp-bevel-top)',
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-[var(--ctp-text)]">
                    <Gamepad2 className="size-5 text-[var(--ctp-sky)]" />
                    Stellite
                  </span>
                  <span
                    className="bp-chip"
                    style={{
                      background: 'color-mix(in srgb, var(--ctp-sky) 14%, var(--ctp-surface0))',
                      borderColor: 'color-mix(in srgb, var(--ctp-sky) 36%, transparent)',
                      color: 'var(--ctp-sky)',
                    }}
                  >
                    stellite.games
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ctp-subtext0)]">
                  Browser-native gaming platform bringing desktop and web game runtimes directly
                  into the browser with zero install.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://stellite.games"
                  target="_blank"
                  rel="noreferrer"
                  className="bp-btn-secondary"
                >
                  <span>Launch Stellite</span>
                  <ExternalLink className="size-3.5 opacity-75" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How V8-wasm Works */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold text-[var(--ctp-text)] sm:text-3xl">
              Explore V8-wasm
            </h2>
            <p className="text-sm text-[var(--ctp-subtext0)] sm:text-base">
              Architecture deep dives, generated TypeDoc API docs, benchmarks, and the live
              in-browser engine.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {V8_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col justify-between gap-4 rounded-xl border p-5 no-underline transition-colors hover:border-[var(--ctp-accent)]"
                  style={{
                    background: 'var(--ctp-mantle)',
                    borderColor: 'var(--bp-line-soft)',
                  }}
                >
                  <div className="space-y-2.5">
                    <div className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--bp-line)] bg-[var(--ctp-surface0)] text-[var(--ctp-accent)]">
                      <Icon className="size-4" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--ctp-text)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--ctp-subtext0)]">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--ctp-accent)]">
                    <span>{item.cta}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
