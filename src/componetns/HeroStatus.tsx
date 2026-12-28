import React from 'react';
import { formatNumber, formatRate } from './format';
import { PulseIcon, RankBadgeIcon, RefreshIcon } from './hudIcons';
import './hud.css';
import './HeroStatus.css';

export interface HeroStatusProps {
  level: number;
  xpCurrent: number;
  xpMax: number;
  healthPercent: number;
  regenPerDay: number;
  locationLabel: string;
  statusLabel: string;
  productionLabel: string;
  productionPerHour: number;
  title?: string;
  onCycleProduction?: () => void;
  onOpenProfile?: () => void;
}

export const HeroStatus: React.FC<HeroStatusProps> = ({
  level,
  xpCurrent,
  xpMax,
  healthPercent,
  regenPerDay,
  locationLabel,
  statusLabel,
  productionLabel,
  productionPerHour,
  title = 'Dane bohatera',
  onCycleProduction,
  onOpenProfile,
}) => {
  const xpPercent =
    xpMax > 0 ? Math.max(0, Math.min(100, Math.round((xpCurrent / xpMax) * 100))) : 0;
  const clampedHealth = Math.max(0, Math.min(100, Math.round(healthPercent)));
  const isCriticalHealth = clampedHealth <= 25;

  return (
    <section className="hud-panel hero-status" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">{title}</h2>
        {onOpenProfile && (
          <button
            type="button"
            className="hero-status__profile-link"
            onClick={onOpenProfile}
          >
            Profil
          </button>
        )}
      </div>

      <div className="hero-status__top">
        <span className="hero-status__level">Poziom {level}</span>
        <span className="hero-status__rank-icon">
          <RankBadgeIcon size={28} />
        </span>
      </div>

      <div className="hero-status__metric">
        <div className="hero-status__metric-label">
          PD:{' '}
          <strong>
            {formatNumber(xpCurrent)} / {formatNumber(xpMax)}
          </strong>
        </div>
        <div className="hero-status__bar-row">
          <div
            className="hero-status__bar"
            role="progressbar"
            aria-label="Punkty doświadczenia bohatera"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={xpPercent}
          >
            <div className="hero-status__bar-fill" style={{ width: `${xpPercent}%` }} />
          </div>
          <span className="hero-status__bar-pct">{xpPercent}%</span>
        </div>
      </div>

      <div className="hero-status__metric">
        <div className="hero-status__metric-label">
          ZDROWIE:{' '}
          <strong className={isCriticalHealth ? 'hero-status__health--critical' : undefined}>
            {clampedHealth}%
          </strong>
          <span className="hero-status__sep" aria-hidden="true">•</span>
          <span>+{formatNumber(regenPerDay)}%/dzień</span>
        </div>
        <div className="hero-status__bar-row">
          <div
            className={`hero-status__bar${isCriticalHealth ? ' hero-status__bar--danger' : ''}`}
            role="progressbar"
            aria-label="Zdrowie bohatera"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={clampedHealth}
          >
            <div className="hero-status__bar-fill" style={{ width: `${clampedHealth}%` }} />
          </div>
          <span
            className={`hero-status__pulse${isCriticalHealth ? ' hero-status__pulse--danger' : ''}`}
          >
            <PulseIcon size={26} />
          </span>
        </div>
      </div>

      <div className="hero-status__divider" />

      <div className="hero-status__location">
        <span>{locationLabel}</span>
        <span className="hero-status__sep" aria-hidden="true">•</span>
        <span className="hero-status__state">{statusLabel}</span>
      </div>

      <div className="hero-status__production">
        <span className="hero-status__prod-label">Produkcja:</span>
        {onCycleProduction ? (
          <button
            type="button"
            className="hero-status__prod-btn"
            aria-label={`Zmień produkcję bohatera: ${productionLabel} (${formatRate(productionPerHour)})`}
            onClick={onCycleProduction}
          >
            <span>
              {productionLabel} ({formatRate(productionPerHour)})
            </span>
            <RefreshIcon size={13} />
          </button>
        ) : (
          <span className="hero-status__prod-pill">
            {productionLabel} ({formatRate(productionPerHour)})
          </span>
        )}
      </div>
    </section>
  );
};
