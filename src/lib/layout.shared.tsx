import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight">
          <span
            aria-hidden="true"
            className="inline-flex size-6 items-center justify-center rounded-md border"
            style={{
              background:
                'linear-gradient(180deg, color-mix(in srgb, var(--ctp-accent) 26%, var(--ctp-surface0)), var(--ctp-mantle))',
              borderColor: 'color-mix(in srgb, var(--ctp-accent) 50%, var(--bp-line))',
              color: 'var(--ctp-accent)',
            }}
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
              <path
                d="M3 4.5L8 2l5 2.5v7L8 14l-5-2.5v-7Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M8 2v12M3 4.5l5 2.5 5-2.5"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>V8-wasm</span>
        </span>
      ),
      url: '/docs',
    },
    links: [
      {
        text: 'Docs',
        url: '/docs',
        active: 'url',
      },
      {
        text: 'Playground',
        url: '/docs/playground',
      },
      {
        text: 'Stellite',
        url: 'https://stellite.games',
        external: true,
      },
    ],
  };
}
