import type { ModuleId } from '../../types/t800';

interface NavGlyphProps {
  className?: string;
}

const SVG_BASE = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

/**
 * Custom T-800 24x24 navigation SVG glyphs shared verbatim across mobile bottom bar,
 * More sheet, and desktop carbon sidebar (inheriting currentColor).
 */
export function ModuleIcon({ id, className }: { id: ModuleId; size?: number; className?: string }) {
  const cls = className ? `t800-nav-icon ${className}` : 't800-nav-icon';

  switch (id) {
    case 'sell':
      return (
        <svg className={cls} {...SVG_BASE}>
          <path d="M20.2 13.2 12 21.4 2.7 12.1V3.2h8.9l8.6 8.6a1 1 0 0 1 0 1.4Z" />
          <circle cx="7.1" cy="7.5" r="1.15" />
          <path d="m14.4 8.7.45 1.05 1.15.08-.88.74.28 1.12-.99-.61-.98.61.28-1.12-.88-.74 1.15-.08.42-1.05Z" />
        </svg>
      );
    case 'chats':
      return (
        <svg className={cls} {...SVG_BASE}>
          <path d="M20.2 11.1a7.8 7.8 0 0 1-8.1 7.5 9.1 9.1 0 0 1-3.4-.65L4 20l1.15-3.7a7 7 0 0 1-1.1-3.7 7.8 7.8 0 0 1 8.05-7.5 7.8 7.8 0 0 1 8.1 7.5Z" />
          <path d="M8.2 10.6h7.6M8.2 13.6h5.1" />
        </svg>
      );
    case 'orders':
      return (
        <svg className={cls} {...SVG_BASE}>
          <path d="M7 3.6h7.2l3 3V20a1.2 1.2 0 0 1-1.2 1.2H7A1.2 1.2 0 0 1 5.8 20V4.8A1.2 1.2 0 0 1 7 3.6Z" />
          <path d="M14.1 3.8v3.4h3.1M8.5 10h5.8M8.5 13.1h3.7" />
          <path d="m11.2 16.3 1.3 1.3 2.4-2.7" />
        </svg>
      );
    case 'customers':
      return (
        <svg className={cls} {...SVG_BASE}>
          <circle cx="9" cy="8" r="3.1" />
          <path d="M3.3 19.8v-1.2a5.7 5.7 0 0 1 11.4 0v1.2" />
          <path d="M16.1 5.4a3 3 0 0 1 0 5.8M17.2 14.2a4.6 4.6 0 0 1 3.5 4.4v1.2" />
        </svg>
      );
    case 'marketing':
      return (
        <svg className={cls} {...SVG_BASE}>
          <path d="M3.2 10.1v4.2h3.2l9.4 4V6.1l-9.4 4H3.2Z" />
          <path d="m6.4 14.3 1.3 5.1h3.1l-1.7-4.3M18.2 9.2a4.2 4.2 0 0 1 0 6M20.4 7.1a7.2 7.2 0 0 1 0 10.2" />
        </svg>
      );
    case 'reports':
      return (
        <svg className={cls} {...SVG_BASE}>
          <path d="M3.4 20.2h17.2" />
          <rect x="5" y="11.4" width="3.1" height="6.7" rx=".7" />
          <rect x="10.4" y="7.5" width="3.1" height="10.6" rx=".7" />
          <rect x="15.8" y="4.3" width="3.1" height="13.8" rx=".7" />
        </svg>
      );
    case 'team':
      return (
        <svg className={cls} {...SVG_BASE}>
          <circle cx="12" cy="7.4" r="2.75" />
          <circle cx="5.1" cy="9" r="2.05" />
          <circle cx="18.9" cy="9" r="2.05" />
          <path d="M6.8 19.8v-1.2a5.2 5.2 0 0 1 10.4 0v1.2M1.8 19.8v-.9a3.4 3.4 0 0 1 3.4-3.4h1.1M22.2 19.8v-.9a3.4 3.4 0 0 0-3.4-3.4h-1.1" />
        </svg>
      );
    case 'setup':
      return (
        <svg className={cls} {...SVG_BASE}>
          <path d="M4 6.1h16M4 12h16M4 17.9h16" />
          <circle cx="9" cy="6.1" r="1.8" fill="var(--nav-icon-bg, #FFFCF7)" />
          <circle cx="15.5" cy="12" r="1.8" fill="var(--nav-icon-bg, #FFFCF7)" />
          <circle cx="7" cy="17.9" r="1.8" fill="var(--nav-icon-bg, #FFFCF7)" />
        </svg>
      );
  }
}

export function MoreIcon({ className }: NavGlyphProps) {
  const cls = className ? `t800-nav-icon ${className}` : 't800-nav-icon';
  return (
    <svg className={cls} {...SVG_BASE}>
      <rect x="4" y="4" width="6" height="6" rx="1.35" />
      <rect x="14" y="4" width="6" height="6" rx="1.35" />
      <rect x="4" y="14" width="6" height="6" rx="1.35" />
      <rect x="14" y="14" width="6" height="6" rx="1.35" />
    </svg>
  );
}
