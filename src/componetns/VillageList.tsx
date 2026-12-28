import React from 'react';
import { formatNumber } from './format';
import './hud.css';
import './VillageList.css';

export interface VillageListItem {
  id: string;
  code: string;
  name: string;
  coords: string;
  loyalty: number;
  population: number;
  underAttack?: boolean;
}

export interface VillageListProps {
  villages: VillageListItem[];
  activeVillageId?: string;
  maxVillages?: number;
  title?: string;
  onSelectVillage?: (village: VillageListItem) => void;
}

export const VillageList: React.FC<VillageListProps> = ({
  villages,
  activeVillageId,
  maxVillages,
  title = 'Lista osad',
  onSelectVillage,
}) => {
  const limit = maxVillages ?? villages.length;

  return (
    <section className="hud-panel village-list" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">
          {title} ({villages.length}/{limit})
        </h2>
      </div>

      {villages.length === 0 ? (
        <div className="hud-panel__empty">Brak osad na koncie</div>
      ) : (
        <ul className="village-list__items">
          {villages.map((village) => {
            const isActive = village.id === activeVillageId;
            return (
              <li key={village.id}>
                <button
                  type="button"
                  className={`village-list__item${isActive ? ' village-list__item--active' : ''}${village.underAttack ? ' village-list__item--alert' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => onSelectVillage?.(village)}
                >
                  <span className="village-list__title">
                    <span
                      className={`village-list__dot${isActive ? ' village-list__dot--active' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="village-list__name">
                      [{village.code}] {village.name}
                    </span>
                    <span className="village-list__sep" aria-hidden="true">•</span>
                    <span className="village-list__coords">({village.coords})</span>
                  </span>
                  <span className="village-list__meta">
                    [{village.loyalty}% pop: {formatNumber(village.population)}]
                    {village.underAttack && (
                      <span className="village-list__alert-tag">Atak</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
