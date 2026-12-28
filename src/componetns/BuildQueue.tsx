import React from 'react';
import { AcademyIcon, BuildingIcon, ResourceGlyph } from './hudIcons';
import type { ResourceType } from './VillageMap';
import './hud.css';
import './BuildQueue.css';

export type BuildQueueIconType = 'building' | 'academy' | ResourceType;

export interface BuildQueueItem {
  id: string;
  name: string;
  targetLevel: number;
  remainingTime: string;
  /** Postęp budowy 0..100 */
  progressPercent: number;
  iconType?: BuildQueueIconType;
}

export interface BuildQueueProps {
  items: BuildQueueItem[];
  title?: string;
  maxItems?: number;
  addButtonLabel?: string;
  onAddClick?: () => void;
  onCancelItem?: (item: BuildQueueItem) => void;
}

function renderBuildIcon(iconType: BuildQueueIconType = 'building'): React.ReactNode {
  switch (iconType) {
    case 'academy':
      return <AcademyIcon size={20} />;
    case 'wood':
    case 'clay':
    case 'iron':
    case 'crop':
      return <ResourceGlyph type={iconType} size={20} />;
    case 'building':
      return <BuildingIcon size={20} />;
  }
}

export const BuildQueue: React.FC<BuildQueueProps> = ({
  items,
  title = 'Kolejka budowy',
  maxItems,
  addButtonLabel = '+ Dodaj do kolejki',
  onAddClick,
  onCancelItem,
}) => {
  const isFull = maxItems !== undefined && items.length >= maxItems;

  return (
    <section className="hud-panel build-queue" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">
          {title}
          {maxItems !== undefined ? ` (${items.length}/${maxItems})` : ''}
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="hud-panel__empty">Kolejka budowy jest pusta</div>
      ) : (
        <ul className="build-queue__list">
          {items.map((item) => {
            const clamped = Math.max(0, Math.min(100, item.progressPercent));
            const label = `${item.name} (Poz. ${item.targetLevel})`;
            return (
              <li key={item.id} className="build-queue__item">
                <span className="build-queue__icon">{renderBuildIcon(item.iconType)}</span>
                <div className="build-queue__content">
                  <div className="build-queue__row">
                    <span className="build-queue__name">{label}</span>
                    <span className="build-queue__time">{item.remainingTime}</span>
                    {onCancelItem && (
                      <button
                        type="button"
                        className="build-queue__cancel"
                        aria-label={`Anuluj budowę: ${label}`}
                        onClick={() => onCancelItem(item)}
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <div
                    className="build-queue__progress"
                    role="progressbar"
                    aria-label={`Postęp budowy: ${label}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(clamped)}
                  >
                    <div
                      className="build-queue__progress-fill"
                      style={{ width: `${clamped}%` }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {onAddClick && (
        <button
          type="button"
          className="build-queue__add-btn"
          disabled={isFull}
          onClick={onAddClick}
        >
          {addButtonLabel}
        </button>
      )}
    </section>
  );
};
