import React from 'react';
import {
  AlertCircleIcon,
  ExpeditionIcon,
  MerchantIcon,
  SwordsIcon,
  UsersIcon,
} from './hudIcons';
import './hud.css';
import './UnitMovements.css';

export type MovementType =
  | 'incoming_attack'
  | 'reinforcement'
  | 'expedition'
  | 'outgoing_attack'
  | 'merchant';

export interface UnitMovementItem {
  id: string;
  type: MovementType;
  label: string;
  eta: string;
  detail: string;
}

export interface MerchantStatus {
  active: number;
  total: number;
  label?: string;
}

export interface UnitMovementsProps {
  movements: UnitMovementItem[];
  title?: string;
  alertText?: string;
  merchants?: MerchantStatus;
  onSelectMovement?: (movement: UnitMovementItem) => void;
}

function renderMovementIcon(type: MovementType): React.ReactNode {
  switch (type) {
    case 'incoming_attack':
    case 'outgoing_attack':
      return <SwordsIcon size={17} />;
    case 'reinforcement':
      return <UsersIcon size={17} />;
    case 'expedition':
      return <ExpeditionIcon size={17} />;
    case 'merchant':
      return <MerchantIcon size={17} />;
  }
}

export const UnitMovements: React.FC<UnitMovementsProps> = ({
  movements,
  title = 'Aktywne rozkazy / ataki',
  alertText,
  merchants,
  onSelectMovement,
}) => {
  const hasIncomingAttack = movements.some((m) => m.type === 'incoming_attack');
  const resolvedAlert =
    alertText ?? (hasIncomingAttack ? 'Atak / ruchy wojsk' : undefined);

  return (
    <section className="hud-panel unit-movements" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">{title}</h2>
      </div>

      {resolvedAlert && (
        <div className="unit-movements__alert" role="alert">
          <AlertCircleIcon size={16} />
          <span>{resolvedAlert}</span>
        </div>
      )}

      {movements.length === 0 ? (
        <div className="hud-panel__empty">Brak aktywnych ruchów wojsk</div>
      ) : (
        <ul className="unit-movements__list">
          {movements.map((movement) => {
            const isDanger = movement.type === 'incoming_attack';
            const content = (
              <>
                <span className="unit-movements__icon">{renderMovementIcon(movement.type)}</span>
                <span className="unit-movements__body">
                  <span className="unit-movements__row">
                    <span className="unit-movements__label">{movement.label}:</span>{' '}
                    <span className="unit-movements__eta">{movement.eta}</span>
                  </span>
                  <span className="unit-movements__detail">{movement.detail}</span>
                </span>
              </>
            );

            return (
              <li key={movement.id}>
                {onSelectMovement ? (
                  <button
                    type="button"
                    className={`unit-movements__item${isDanger ? ' unit-movements__item--attack' : ''}`}
                    onClick={() => onSelectMovement(movement)}
                  >
                    {content}
                  </button>
                ) : (
                  <div
                    className={`unit-movements__item unit-movements__item--static${isDanger ? ' unit-movements__item--attack' : ''}`}
                  >
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {merchants && (
        <div className="unit-movements__merchants">
          <MerchantIcon size={15} className="unit-movements__merchant-icon" />
          <span>
            Handlarze: <strong>{merchants.active}/{merchants.total}</strong>
            {merchants.label ? ` (${merchants.label})` : ''}
          </span>
        </div>
      )}
    </section>
  );
};
