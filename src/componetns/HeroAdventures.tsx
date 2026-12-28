import React from 'react';
import './hud.css';
import './HeroAdventures.css';

export type AdventureDifficulty = 'normal' | 'hard';

export interface ActiveAdventure {
  title: string;
  eta: string;
}

export interface HeroAdventureItem {
  id: string;
  title: string;
  coords: string;
  distance: string;
  difficulty: AdventureDifficulty;
  marchTime: string;
  riskLabel: string;
}

export interface HeroAdventuresProps {
  adventures: HeroAdventureItem[];
  activeAdventure?: ActiveAdventure;
  idleMessage?: string;
  title?: string;
  canSendHero?: boolean;
  onSendHero?: (adventure: HeroAdventureItem) => void;
}

export const HeroAdventures: React.FC<HeroAdventuresProps> = ({
  adventures,
  activeAdventure,
  idleMessage = 'Brak aktywnej wyprawy. Bohater stacjonuje w osadzie.',
  title = 'Wyprawy i misje',
  canSendHero = true,
  onSendHero,
}) => {
  const isHeroBusy = Boolean(activeAdventure) || !canSendHero;

  return (
    <section className="hud-panel hero-adventures" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">
          {title} ({adventures.length} dostępne)
        </h2>
      </div>

      <div className="hero-adventures__active">
        <div className="hero-adventures__subhead">Aktywna wyprawa</div>
        {activeAdventure ? (
          <div className="hero-adventures__active-box hero-adventures__active-box--running">
            <span>{activeAdventure.title}</span>
            <strong>{activeAdventure.eta}</strong>
          </div>
        ) : (
          <div className="hero-adventures__active-box">{idleMessage}</div>
        )}
      </div>

      <div className="hero-adventures__subhead">Dostępne wyprawy</div>

      {adventures.length === 0 ? (
        <div className="hud-panel__empty">Brak dostępnych wypraw</div>
      ) : (
        <ul className="hero-adventures__list">
          {adventures.map((adv) => {
            const isHard = adv.difficulty === 'hard';
            return (
              <li key={adv.id} className="hero-adventures__card">
                <div className="hero-adventures__card-top">
                  <span className="hero-adventures__card-title">
                    {adv.title} ({adv.coords})
                  </span>
                  <span className="hero-adventures__distance">Odległość: {adv.distance}</span>
                </div>

                <div className="hero-adventures__card-meta">
                  <span
                    className={`hero-adventures__badge${
                      isHard ? ' hero-adventures__badge--hard' : ' hero-adventures__badge--normal'
                    }`}
                  >
                    {isHard ? 'Trudna' : 'Normalna'}
                  </span>
                  <span className="hero-adventures__march">Czas marszu: {adv.marchTime}</span>
                </div>

                <div className="hero-adventures__risk">{adv.riskLabel}</div>

                <button
                  type="button"
                  className="hero-adventures__send-btn"
                  disabled={isHeroBusy || !onSendHero}
                  onClick={() => onSendHero?.(adv)}
                >
                  [ Wyślij bohatera ]
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
