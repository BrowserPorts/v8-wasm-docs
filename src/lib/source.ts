import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { createElement } from 'react';
import {
  BookOpen,
  Code2,
  Cpu,
  Gauge,
  Terminal,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  Code2,
  Cpu,
  Gauge,
  Terminal,
};

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  icon(icon) {
    if (!icon) return undefined;
    const Component = ICONS[icon];
    if (!Component) return undefined;
    return createElement(Component, { className: 'size-4' });
  },
});
