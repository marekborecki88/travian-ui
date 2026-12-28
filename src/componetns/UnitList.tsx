import React from 'react';
import { formatNumber } from './format';
import {
  CatapultIcon,
  CavalryIcon,
  InfantryIcon,
  RamIcon,
  ScoutIcon,
  ShieldUnitIcon,
  UserIcon,
  UsersIcon,
} from './hudIcons';
import './hud.css';
import './UnitList.css';

export type UnitIconType =
  | 'infantry'
  | 'defender'
  | 'cavalry'
  | 'heavy_cavalry'
  | 'catapult'
  | 'ram'
  | 'scout'
  | 'settler'
  | 'chief';

export interface UnitListItem {
  id: string;
  name: string;
  count: number;
  maxCount?: number;
  iconType: UnitIconType;
}

export interface UnitListProps {
  units: UnitListItem[];
  upkeepPerHour?: number;
  title?: string;
  onSelectUnit?: (unit: UnitListItem) => void;
}

function renderUnitIcon(iconType: UnitIconType): React.ReactNode {
  switch (iconType) {
    case 'infantry':
      return <InfantryIcon size={18} />;
    case 'defender':
      return <ShieldUnitIcon size={18} />;
    case 'cavalry':
    case 'heavy_cavalry':
      return <CavalryIcon size={18} />;
    case 'catapult':
      return <CatapultIcon size={18} />;
    case 'ram':
      return <RamIcon size={18} />;
    case 'scout':
      return <ScoutIcon size={18} />;
    case 'settler':
      return <UsersIcon size={18} />;
    case 'chief':
      return <UserIcon size={18} />;
  }
}

export const UnitList: React.FC<UnitListProps> = ({
  units,
  upkeepPerHour,
  title = 'Garnizon i wojsko',
  onSelectUnit,
}) => {
  return (
    <section className="hud-panel unit-list" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">{title}</h2>
      </div>

      {upkeepPerHour !== undefined && (
        <div className="unit-list__upkeep">
          Utrzymanie wojska:{' '}
          <span className="unit-list__upkeep-value">
            {upkeepPerHour > 0 ? `-${formatNumber(upkeepPerHour)}` : formatNumber(upkeepPerHour)} zboża/h
          </span>
        </div>
      )}

      {units.length === 0 ? (
        <div className="hud-panel__empty">Brak jednostek w osadzie</div>
      ) : (
        <ul className="unit-list__items">
          {units.map((unit) => {
            const countText =
              unit.maxCount !== undefined
                ? `${formatNumber(unit.count)} / ${formatNumber(unit.maxCount)}`
                : formatNumber(unit.count);

            const inner = (
              <>
                <span className="unit-list__icon">{renderUnitIcon(unit.iconType)}</span>
                <span className="unit-list__name">{unit.name}:</span>
                <span className="unit-list__count">{countText}</span>
              </>
            );

            return (
              <li key={unit.id} className="unit-list__row">
                {onSelectUnit ? (
                  <button
                    type="button"
                    className="unit-list__btn"
                    onClick={() => onSelectUnit(unit)}
                  >
                    {inner}
                  </button>
                ) : (
                  <div className="unit-list__static">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
