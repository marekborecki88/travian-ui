import React from 'react';
import { BuildQueue, type BuildQueueProps } from './BuildQueue';
import { formatNumber, formatRate } from './format';
import { GalaxyIcon } from './hudIcons';
import { TopBar, type TopBarProps } from './TopBar';
import { UnitList, type UnitListProps } from './UnitList';
import { UnitMovements, type UnitMovementsProps } from './UnitMovements';
import { VillageList, type VillageListProps } from './VillageList';
import { VillageMap, type VillageMapProps } from './VillageMap';
import './hud.css';
import './GameLayout.css';

export interface GameFooterInfo {
  culturePoints: number;
  culturePointsMax: number;
  villagesCurrent: number;
  villagesMax: number;
  totalProductionPerHour: number;
  alliance?: string;
  serverCode: string;
}

export interface GameLayoutProps {
  topBar: TopBarProps;
  villageList: VillageListProps;
  unitMovements: UnitMovementsProps;
  unitList: UnitListProps;
  buildQueue: BuildQueueProps;
  villageMap: VillageMapProps;
  centerTitle?: string;
  galaxyMapLabel?: string;
  onGalaxyMapClick?: () => void;
  footer?: GameFooterInfo;
  /** Opcjonalny zamiennik zawartości centralnego widoku dla innych ekranów aplikacji */
  children?: React.ReactNode;
}

export const GameLayout: React.FC<GameLayoutProps> = ({
  topBar,
  villageList,
  unitMovements,
  unitList,
  buildQueue,
  villageMap,
  centerTitle = 'Widok strukturalny osady',
  galaxyMapLabel = 'Mapa galaktyki',
  onGalaxyMapClick,
  footer,
  children,
}) => {
  return (
    <div className="game-layout">
      <div className="game-layout__top">
        <TopBar {...topBar} />
      </div>

      <div className="game-layout__body">
        <aside className="game-layout__sidebar game-layout__sidebar--left" aria-label="Osady i ruchy wojsk">
          <VillageList {...villageList} />
          <UnitMovements {...unitMovements} />
        </aside>

        <main className="game-layout__center" aria-label={centerTitle}>
          <div className="game-layout__center-bar">
            <h1 className="game-layout__center-title">{centerTitle}</h1>
            {onGalaxyMapClick && (
              <button
                type="button"
                className="game-layout__galaxy-btn"
                onClick={onGalaxyMapClick}
              >
                <GalaxyIcon size={17} />
                <span>{galaxyMapLabel}</span>
              </button>
            )}
          </div>

          <div className="game-layout__stage">
            <div className="game-layout__compass" aria-hidden="true">
              <span className="game-layout__cardinal game-layout__cardinal--n">N</span>
              <span className="game-layout__cardinal game-layout__cardinal--e">E</span>
              <span className="game-layout__cardinal game-layout__cardinal--s">S</span>
              <span className="game-layout__cardinal game-layout__cardinal--w">W</span>
            </div>
            <div className="game-layout__map-wrap">
              {children ?? <VillageMap {...villageMap} />}
            </div>
          </div>
        </main>

        <aside className="game-layout__sidebar game-layout__sidebar--right" aria-label="Garnizon i budowa">
          <UnitList {...unitList} />
          <BuildQueue {...buildQueue} />
        </aside>
      </div>

      {footer && (
        <footer className="game-layout__footer" aria-label="Podsumowanie imperium">
          <span>
            Punkty kultury: <strong>{formatNumber(footer.culturePoints)}</strong> /{' '}
            {formatNumber(footer.culturePointsMax)} (Osady: {footer.villagesCurrent}/
            {footer.villagesMax})
          </span>
          <span className="game-layout__footer-sep" aria-hidden="true">•</span>
          <span>
            Produkcja surowców: <strong>{formatRate(footer.totalProductionPerHour)}</strong>
          </span>
          {footer.alliance && (
            <>
              <span className="game-layout__footer-sep" aria-hidden="true">•</span>
              <span>
                Sojusz: <strong>[{footer.alliance}]</strong>
              </span>
            </>
          )}
          <span className="game-layout__footer-sep" aria-hidden="true">•</span>
          <span>
            Serwer: <strong>{footer.serverCode}</strong>
          </span>
        </footer>
      )}
    </div>
  );
};
