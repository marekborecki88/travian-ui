import React, { useState } from 'react';
import {
  ArmorIcon,
  BookIcon,
  BootsIcon,
  CageIcon,
  CropIcon,
  HelmetIcon,
  MountIcon,
  PotionIcon,
  ScrollIcon,
  ShieldIcon,
  SwordIcon,
  WoodIcon,
  WrenchIcon,
} from './hudIcons';
import './hud.css';
import './HeroEquipment.css';

export type EquipmentSlotType = 'armor' | 'weapon' | 'boots' | 'helmet' | 'shield' | 'mount';

export interface HeroEquipmentSlot {
  id: string;
  slotType: EquipmentSlotType;
  slotLabel: string;
  itemName?: string;
  bonusText?: string;
}

export type BackpackIconType =
  | 'potion'
  | 'cage'
  | 'scroll'
  | 'book'
  | 'wood'
  | 'crop'
  | 'upgrade';

export interface HeroBackpackItem {
  id: string;
  name?: string;
  quantity?: number;
  shortEffect?: string;
  description?: string;
  iconType?: BackpackIconType;
  usable?: boolean;
}

export interface HeroEquipmentProps {
  equipmentSlots: HeroEquipmentSlot[];
  backpackSlots: HeroBackpackItem[];
  title?: string;
  subtitle?: string;
  selectedSlotId?: string;
  selectedItemId?: string;
  onSelectEquipmentSlot?: (slot: HeroEquipmentSlot) => void;
  onSelectBackpackItem?: (item: HeroBackpackItem) => void;
  onUseBackpackItem?: (item: HeroBackpackItem) => void;
}

const LEFT_ORDER: EquipmentSlotType[] = ['armor', 'weapon', 'boots'];
const RIGHT_ORDER: EquipmentSlotType[] = ['helmet', 'shield', 'mount'];

function renderEquipmentIcon(slotType: EquipmentSlotType): React.ReactNode {
  switch (slotType) {
    case 'armor':
      return <ArmorIcon size={24} />;
    case 'weapon':
      return <SwordIcon size={24} />;
    case 'boots':
      return <BootsIcon size={24} />;
    case 'helmet':
      return <HelmetIcon size={24} />;
    case 'shield':
      return <ShieldIcon size={24} />;
    case 'mount':
      return <MountIcon size={24} />;
  }
}

function renderBackpackIcon(iconType?: BackpackIconType): React.ReactNode {
  switch (iconType) {
    case 'potion':
      return <PotionIcon size={18} />;
    case 'cage':
      return <CageIcon size={18} />;
    case 'scroll':
      return <ScrollIcon size={18} />;
    case 'book':
      return <BookIcon size={18} />;
    case 'wood':
      return <WoodIcon size={18} />;
    case 'crop':
      return <CropIcon size={18} />;
    case 'upgrade':
      return <WrenchIcon size={18} />;
    default:
      return null;
  }
}

export const HeroEquipment: React.FC<HeroEquipmentProps> = ({
  equipmentSlots,
  backpackSlots,
  title = 'Ekwipunek taktyczny i plecak',
  subtitle = 'Zamontowane moduły wyposażenia',
  selectedSlotId,
  selectedItemId,
  onSelectEquipmentSlot,
  onSelectBackpackItem,
  onUseBackpackItem,
}) => {
  const firstNonEmpty = backpackSlots.find((item) => Boolean(item.name));
  const [internalSelectedItemId, setInternalSelectedItemId] = useState<string | undefined>(
    firstNonEmpty?.id,
  );

  const activeItemId = selectedItemId ?? internalSelectedItemId;
  const activeItem = backpackSlots.find((item) => item.id === activeItemId) ?? firstNonEmpty;

  const findSlot = (type: EquipmentSlotType) =>
    equipmentSlots.find((s) => s.slotType === type);

  const renderSlotButton = (slot: HeroEquipmentSlot | undefined, side: 'left' | 'right') => {
    if (!slot) return null;
    const isSelected = slot.id === selectedSlotId;
    return (
      <button
        key={slot.id}
        type="button"
        className={`hero-eq__slot hero-eq__slot--${side}${isSelected ? ' hero-eq__slot--selected' : ''}`}
        onClick={() => onSelectEquipmentSlot?.(slot)}
      >
        <div className="hero-eq__slot-text">
          <span className="hero-eq__slot-label">{slot.slotLabel}</span>
          <span className="hero-eq__slot-name">
            {slot.itemName ? `[${slot.itemName}]` : '[Pusty slot]'}
          </span>
          {slot.bonusText && <span className="hero-eq__slot-bonus">{slot.bonusText}</span>}
        </div>
        <span className="hero-eq__hex" aria-hidden="true">
          {renderEquipmentIcon(slot.slotType)}
        </span>
      </button>
    );
  };

  return (
    <section className="hud-panel hero-eq" aria-label={title}>
      <div className="hud-panel__header">
        <h2 className="hud-panel__title">{title}</h2>
      </div>

      <div className="hero-eq__subhead">{subtitle}</div>

      <div className="hero-eq__diagram">
        <svg
          className="hero-eq__lines"
          viewBox="0 0 400 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="200" y1="130" x2="112" y2="42" />
          <line x1="200" y1="130" x2="104" y2="130" />
          <line x1="200" y1="130" x2="112" y2="218" />
          <line x1="200" y1="130" x2="288" y2="42" />
          <line x1="200" y1="130" x2="296" y2="130" />
          <line x1="200" y1="130" x2="288" y2="218" />
        </svg>

        <div className="hero-eq__col hero-eq__col--left">
          {LEFT_ORDER.map((type) => renderSlotButton(findSlot(type), 'left'))}
        </div>

        <div className="hero-eq__center" aria-hidden="true">
          <div className="hero-eq__core-hex">
            <SwordIcon size={34} />
          </div>
        </div>

        <div className="hero-eq__col hero-eq__col--right">
          {RIGHT_ORDER.map((type) => renderSlotButton(findSlot(type), 'right'))}
        </div>
      </div>

      <div className="hero-eq__backpack-head">
        <span>Plecak / zasoby ({backpackSlots.length} slotów)</span>
      </div>

      <div className="hero-eq__grid" role="list" aria-label="Plecak bohatera">
        {backpackSlots.map((item) => {
          const isEmpty = !item.name;
          const isSelected = !isEmpty && item.id === activeItem?.id;

          return (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className={`hero-eq__item${isEmpty ? ' hero-eq__item--empty' : ''}${
                isSelected ? ' hero-eq__item--selected' : ''
              }`}
              onClick={() => {
                if (!isEmpty) {
                  setInternalSelectedItemId(item.id);
                }
                onSelectBackpackItem?.(item);
              }}
            >
              {isEmpty ? (
                <>
                  <span className="hero-eq__item-empty-title">[Pusty]</span>
                  <span className="hero-eq__item-sub">+ dodaj przedmiot</span>
                </>
              ) : (
                <>
                  <span className="hero-eq__item-icon">{renderBackpackIcon(item.iconType)}</span>
                  <span className="hero-eq__item-body">
                    <span className="hero-eq__item-name">
                      {item.name}
                      {item.quantity !== undefined ? ` (${item.quantity})` : ''}
                    </span>
                    {item.shortEffect && (
                      <span className="hero-eq__item-sub">{item.shortEffect}</span>
                    )}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {activeItem && activeItem.name && (
        <div className="hero-eq__detail">
          <div className="hero-eq__detail-text">
            <strong>
              {activeItem.name}
              {activeItem.quantity !== undefined ? ` (${activeItem.quantity})` : ''}
            </strong>
            {activeItem.description && <span>{activeItem.description}</span>}
          </div>
          {activeItem.usable && onUseBackpackItem && (
            <button
              type="button"
              className="hero-eq__use-btn"
              onClick={() => onUseBackpackItem(activeItem)}
            >
              Użyj
            </button>
          )}
        </div>
      )}
    </section>
  );
};
