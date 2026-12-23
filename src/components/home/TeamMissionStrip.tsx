import { ChevronRight, Target } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ASSETS, GLASS_ASSETS, TEAM_MISSION } from '../../data/demoData';
import { GlassIllustration } from '../ui/GlassIllustration';

interface TeamMissionStripProps {
  onOpenLeaderboard: () => void;
}

/**
 * Stepped-block geometric motif inspired by layered paper / enamel bands.
 * Anchored and clipped on the upper-left so it never crosses text or controls.
 */
function SteppedBlockPattern({ prefersReducedMotion }: { prefersReducedMotion: boolean | null }) {
  const bands = [
    { x: -12, y: 6, w: 118, h: 14, fill: '#F4F0E8', opacity: 0.72 },
    { x: -16, y: 24, w: 96, h: 14, fill: '#B68A4B', opacity: 0.78 },
    { x: -8, y: 42, w: 126, h: 14, fill: '#A94330', opacity: 0.84 },
    { x: -18, y: 60, w: 88, h: 14, fill: '#B8BEC2', opacity: 0.56 },
    { x: -10, y: 78, w: 106, h: 14, fill: '#3A3631', opacity: 0.78 },
  ];

  return (
    <svg
      width="136"
      height="104"
      viewBox="0 0 136 104"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '-4px',
        left: '-4px',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <defs>
        <filter id="t800-block-depth" x="-10%" y="-15%" width="125%" height="145%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0F0E0C" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter="url(#t800-block-depth)">
        {bands.map((band, index) => (
          <motion.rect
            key={index}
            x={band.x}
            y={band.y}
            width={band.w}
            height={band.h}
            rx={4}
            fill={band.fill}
            fillOpacity={band.opacity}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.14,
              delay: prefersReducedMotion ? 0 : index * 0.018,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </g>
    </svg>
  );
}

export function TeamMissionStrip({ onOpenLeaderboard }: TeamMissionStripProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Team reward"
      className="reward-surface"
      initial={prefersReducedMotion ? false : { opacity: 0.94, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
      style={{
        flexShrink: 0,
        color: 'var(--t800-surface)',
        borderRadius: 'var(--t800-radius-panel)',
        padding: '13px 16px 6px',
        display: 'flex',
        flexDirection: 'column',
        gap: '9px',
      }}
    >
      <img
        src={GLASS_ASSETS.patterns.facetedGlass}
        alt=""
        aria-hidden="true"
        className="glass-pattern-corner glass-pattern-corner--faceted-dark"
      />
      <img
        src={GLASS_ASSETS.patterns.radialRosette}
        alt=""
        aria-hidden="true"
        className="glass-pattern-corner glass-pattern-corner--rosette"
      />
      <SteppedBlockPattern prefersReducedMotion={prefersReducedMotion} />

      {/* Upper reward area: pattern on left, reward info aligned on right */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '10px',
          paddingLeft: '104px',
        }}
      >
        <GlassIllustration
          src={GLASS_ASSETS.icons.rewardGift}
          size={58}
          fallback={
            <img
              src={ASSETS.teamRewardGift}
              alt=""
              width={44}
              height={44}
              style={{ width: '44px', height: '44px', objectFit: 'contain', flexShrink: 0 }}
            />
          }
        />
        <div style={{ minWidth: 0, textAlign: 'right' }}>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--t800-brass)',
              lineHeight: 1.25,
            }}
          >
            Team reward
          </div>
          <div
            className="tabular-nums"
            style={{
              fontFamily: 'var(--t800-font-ui)',
              fontSize: '26px',
              fontWeight: 700,
              color: 'var(--t800-surface)',
              lineHeight: 1.1,
              marginTop: '2px',
            }}
          >
            {TEAM_MISSION.rewardDisplay}
          </div>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 400,
              color: 'var(--t800-stone)',
              lineHeight: 1.3,
              marginTop: '4px',
            }}
          >
            {TEAM_MISSION.deadlineDisplay}
          </div>
        </div>
      </div>

      {/* Bottom goal & leaderboard action row (preserved exactly) */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          borderTop: '1px solid rgba(255, 252, 247, 0.14)',
          paddingTop: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '15px',
            fontWeight: 500,
            color: 'var(--t800-stone)',
          }}
        >
          <Target size={16} color="var(--t800-brass)" aria-hidden="true" />
          <span>{TEAM_MISSION.goalDisplay}</span>
        </span>

        <button
          type="button"
          onClick={onOpenLeaderboard}
          className="t800-reward-cta"
          style={{
            minHeight: '44px',
            padding: '0 8px',
            marginRight: '-8px',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: 600,
            color: 'var(--t800-surface)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            flexShrink: 0,
            whiteSpace: 'nowrap',
            transition: 'background-color var(--t800-duration-micro) var(--t800-ease-out), transform var(--t800-duration-micro) var(--t800-ease-out)',
          }}
        >
          <span>View leaderboard</span>
          <ChevronRight size={17} color="var(--t800-brass)" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
