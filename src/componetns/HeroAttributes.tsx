import React from 'react';
import './hud.css';
import './HeroAttributes.css';

export interface HeroAttributeItem {
  id: string;
  label: string;
  /** Liczba wypełnionych segmentów (0..maxSegments) */
  points: number;
  maxSegments?: number;
  displayValue: string;
  bonusText: string;
}

export interface HeroAttributesProps {
  attributes: HeroAttributeItem[];
  availablePoints: number;
  title?: string;
  hintText?: string;
  onAllocatePoint?: (attributeId: string) => void;
}

export const HeroAttributes: React.FC<HeroAttributesProps> = ({
  attributes,
  availablePoints,
  title = 'Rozdział punktów',
  hintText = 'Kliknij [+], aby przydzielić wolne punkty atrybutów.',
  onAllocatePoint,
}) => {
  return (
    <section className="hud-panel hero-attributes" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">
          {title} (Dostępne punkty: {availablePoints})
        </h2>
      </div>

      <ul className="hero-attributes__list">
        {attributes.map((attr) => {
          const totalSegments = attr.maxSegments ?? 10;
          const filled = Math.max(0, Math.min(totalSegments, attr.points));
          const canAllocate = availablePoints > 0 && filled < totalSegments && !!onAllocatePoint;

          return (
            <li key={attr.id} className="hero-attributes__item">
              <div className="hero-attributes__info">
                <div className="hero-attributes__top">
                  <span className="hero-attributes__name">{attr.label}</span>
                  <span className="hero-attributes__value">{attr.displayValue}</span>
                </div>

                <div className="hero-attributes__bottom">
                  <div
                    className="hero-attributes__segments"
                    aria-label={`${attr.label}: ${filled} z ${totalSegments}`}
                  >
                    {Array.from({ length: totalSegments }, (_, index) => (
                      <span
                        key={index}
                        className={`hero-attributes__seg${
                          index < filled ? ' hero-attributes__seg--filled' : ''
                        }`}
                      />
                    ))}
                    <span className="hero-attributes__step">+1</span>
                  </div>
                  <span className="hero-attributes__bonus">{attr.bonusText}</span>
                </div>
              </div>

              <button
                type="button"
                className="hero-attributes__add-btn"
                aria-label={`Dodaj punkt do: ${attr.label}`}
                disabled={!canAllocate}
                onClick={() => onAllocatePoint?.(attr.id)}
              >
                +
              </button>
            </li>
          );
        })}
      </ul>

      {hintText && <p className="hero-attributes__hint">{hintText}</p>}
    </section>
  );
};
