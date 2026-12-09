import { TrendIndicator } from './TrendIndicator';

/**
 * Isolated dev-only test fixture for verifying TrendIndicator states (up, down, neutral).
 * Never rendered on the delivered 3 challenge screens or included in production output.
 */
export function TrendIndicatorFixture() {
  return (
    <main
      style={{
        padding: '32px',
        background: 'var(--t800-canvas)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'flex-start',
      }}
    >
      <h1 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--t800-ink)' }}>
        TrendIndicator isolated test fixture
      </h1>
      <div data-testid="trend-up">
        <TrendIndicator
          trend={{
            direction: 'up',
            value: '+10',
            sourceLabel: 'sample comparison',
            accessibleLabel: 'Increased compared with the previous period',
          }}
        />
      </div>
      <div data-testid="trend-down">
        <TrendIndicator
          trend={{
            direction: 'down',
            value: '-10',
            sourceLabel: 'sample comparison',
            accessibleLabel: 'Decreased compared with the previous period',
          }}
        />
      </div>
      <div data-testid="trend-neutral">
        <TrendIndicator
          trend={{
            direction: 'neutral',
            accessibleLabel: 'No comparison data available',
          }}
        />
      </div>
    </main>
  );
}
