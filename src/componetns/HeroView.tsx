import React from 'react';
import { formatNumber, formatRate } from './format';
import type { GameFooterInfo } from './GameLayout';
import { HeroAdventures, type HeroAdventuresProps } from './HeroAdventures';
import { HeroAttributes, type HeroAttributesProps } from './HeroAttributes';
import { HeroEquipment, type HeroEquipmentProps } from './HeroEquipment';
import { HeroStatus, type HeroStatusProps } from './HeroStatus';
import { ArrowLeftIcon } from './hudIcons';
import { TopBar, type TopBarProps } from './TopBar';
import './hud.css';
import './GameLayout.css';
import './HeroView.css';

export interface HeroViewProps {
  topBar: TopBarProps;
  heroStatus: HeroStatusProps;
  heroAttributes: HeroAttributesProps;
  heroEquipment: HeroEquipmentProps;
  heroAdventures: HeroAdventuresProps;
  title?: string;
  subtitle?: string;
  backLabel?: string;
  onBackToVillage?: () => void;
  footer?: GameFooterInfo;
}

export const HeroView: React.FC<HeroViewProps> = ({
  topBar,
  heroStatus,
  heroAttributes,
  heroEquipment,
  heroAdventures,
  title = 'Profil bohatera • Sektor taktyczny',
  subtitle = 'Zarządzanie wyposażeniem, statystykami i wyprawami',
  backLabel = 'Powrót do osady',
  onBackToVillage,
  footer,
}) => {
  return (
    <div className="game-layout hero-view">
      <div className="game-layout__top">
        <TopBar {...topBar} />
      </div>

      <div className="hero-view__subbar">
        {onBackToVillage && (
          <button
            type="button"
            className="hero-view__back-btn"
            onClick={onBackToVillage}
          >
            <ArrowLeftIcon size={16} />
            <span>{backLabel}</span>
          </button>
        )}
        <div className="hero-view__titles">
          <h1 className="hero-view__title">{title}</h1>
          <p className="hero-view__subtitle">{subtitle}</p>
        </div>
      </div>

      <main className="hero-view__grid" aria-label={title}>
        <div className="hero-view__col hero-view__col--left">
          <HeroStatus {...heroStatus} onOpenProfile={undefined} />
          <HeroAttributes {...heroAttributes} />
        </div>

        <div className="hero-view__col hero-view__col--center">
          <HeroEquipment {...heroEquipment} />
        </div>

        <div className="hero-view__col hero-view__col--right">
          <HeroAdventures {...heroAdventures} />
        </div>
      </main>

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
