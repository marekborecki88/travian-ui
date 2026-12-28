import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import type { HeroAttributeItem } from './HeroAttributes';
import type { HeroAdventureItem } from './HeroAdventures';
import type { HeroBackpackItem, HeroEquipmentSlot } from './HeroEquipment';
import { HeroView, type HeroViewProps } from './HeroView';

const INITIAL_ATTRIBUTES: HeroAttributeItem[] = [
  { id: 'strength', label: 'Siła walki', points: 7, displayValue: '28', bonusText: '14 200 pkt' },
  { id: 'offense', label: 'Bonus do ataku', points: 6, displayValue: '12%', bonusText: '+12.0% dla armii' },
  { id: 'defense', label: 'Bonus do obrony', points: 5, displayValue: '10%', bonusText: '+10.0% dla armii' },
  { id: 'resources', label: 'Produkcja surowców', points: 8, displayValue: '20', bonusText: '+720/h (wszystkie)' },
];

const EQUIPMENT_SLOTS: HeroEquipmentSlot[] = [
  { id: 'eq-armor', slotType: 'armor', slotLabel: 'Zbroja', itemName: 'Lekki Pancerz Kolczy Poz. 3', bonusText: '+12% regeneracja' },
  { id: 'eq-weapon', slotType: 'weapon', slotLabel: 'Broń (Prawa ręka)', itemName: 'Krótki Miecz Legionisty Poz. 2', bonusText: '+500 siła, +4% siła legionisty' },
  { id: 'eq-boots', slotType: 'boots', slotLabel: 'Buty', itemName: 'Buty Szybkiego Marszu Poz. 2', bonusText: '+15% prędkość armii' },
  { id: 'eq-helmet', slotType: 'helmet', slotLabel: 'Hełm', itemName: 'Hełm Świadomości Poz. 2', bonusText: '+15% PD z wyzwań' },
  { id: 'eq-shield', slotType: 'shield', slotLabel: 'Tarcza / Lewa ręka', itemName: 'Tarcza Operacyjna Poz. 2', bonusText: '+250 obrona' },
  { id: 'eq-mount', slotType: 'mount', slotLabel: 'Wierzchowiec', itemName: 'Koń Wyścigowy Poz. 2', bonusText: '+100% prędkość bohatera' },
];

const BACKPACK_SLOTS: HeroBackpackItem[] = [
  { id: 'bp-1', name: 'Maści lecznicze', quantity: 32, shortEffect: 'Regeneracja +1% HP', description: 'Przywraca 1% zdrowia bohatera na sztukę. Użycie natychmiastowe.', iconType: 'potion', usable: true },
  { id: 'bp-2', name: 'Klatki chwytne', quantity: 14, shortEffect: 'Pojmanie dzikich bestii', description: 'Pozwala pojmać zwierzęta w oazach do obrony osady.', iconType: 'cage' },
  { id: 'bp-3', name: 'Zwoje wiedzy', quantity: 5, shortEffect: '+160 PD bohatera', description: 'Natychmiast dodaje 160 punktów doświadczenia za sztukę.', iconType: 'scroll', usable: true },
  { id: 'bp-4', name: 'Księga mądrości', quantity: 1, shortEffect: 'Reset punktów atrybutów', description: 'Pozwala na ponowne rozdzielenie wszystkich punktów atrybutów.', iconType: 'book', usable: true },
  { id: 'bp-5', name: 'Zasoby drewna', quantity: 12, shortEffect: '+3 000 Drewno', description: 'Pakiet awaryjny drewna dostarczany do magazynu.', iconType: 'wood', usable: true },
  { id: 'bp-6', name: 'Zasoby zboża', quantity: 8, shortEffect: '+5 000 Zboże', description: 'Pakiet awaryjny zboża dostarczany do spichlerza.', iconType: 'crop', usable: true },
  { id: 'bp-7', name: 'Ulepszenie broni', quantity: 1, shortEffect: 'Dla piechoty', description: 'Wzmacnia parametry bojowe piechoty w osadzie.', iconType: 'upgrade' },
  { id: 'bp-8' },
];

const ADVENTURES: HeroAdventureItem[] = [
  { id: 'adv-1', title: 'Sektor Zwiadowczy', coords: '44 | -18', distance: '2.1 j.', difficulty: 'normal', marchTime: '00:18:40', riskLabel: 'Niskie ryzyko (-4-8% HP)' },
  { id: 'adv-2', title: 'Porzucony Posterunek', coords: '41 | -20', distance: '3.5 j.', difficulty: 'hard', marchTime: '00:34:15', riskLabel: 'Średnie ryzyko (-15-22% HP)' },
  { id: 'adv-3', title: 'Krypta Pradawnych', coords: '46 | -14', distance: '4.8 j.', difficulty: 'normal', marchTime: '00:46:50', riskLabel: 'Niskie ryzyko (-6-10% HP)' },
];

const DEFAULT_HERO_VIEW_ARGS: HeroViewProps = {
  topBar: {
    villages: [
      { id: 'v1', label: '[01] NOVA TERRA', coords: '42 | -18' },
      { id: 'v2', label: '[02] HELIOS PRIME', coords: '43 | -17' },
    ],
    activeVillageId: 'v1',
    resources: [
      { type: 'wood', label: 'Drewno', amount: 48250, capacity: 80000, productionPerHour: 1450 },
      { type: 'clay', label: 'Glina', amount: 51900, capacity: 80000, productionPerHour: 1450 },
      { type: 'iron', label: 'Żelazo', amount: 39400, capacity: 80000, productionPerHour: 1200 },
      { type: 'crop', label: 'Zboże', amount: 62100, capacity: 80000, productionPerHour: 840 },
    ],
    freeCrop: { current: 1820, max: 2660 },
    unreadMessages: 1,
    unreadReports: 2,
    serverTime: '12:00:26',
    serverName: 'S1 • GALAXIA',
  },
  heroStatus: {
    level: 18,
    xpCurrent: 24800,
    xpMax: 28000,
    healthPercent: 84,
    regenPerDay: 15,
    locationLabel: 'W osadzie: [01] NOVA TERRA',
    statusLabel: 'Gotowy do akcji',
    productionLabel: 'Wszystkie surowce',
    productionPerHour: 720,
    onCycleProduction: fn(),
  },
  heroAttributes: {
    attributes: INITIAL_ATTRIBUTES,
    availablePoints: 4,
    onAllocatePoint: fn(),
  },
  heroEquipment: {
    equipmentSlots: EQUIPMENT_SLOTS,
    backpackSlots: BACKPACK_SLOTS,
    onSelectEquipmentSlot: fn(),
    onSelectBackpackItem: fn(),
    onUseBackpackItem: fn(),
  },
  heroAdventures: {
    adventures: ADVENTURES,
    onSendHero: fn(),
  },
  onBackToVillage: fn(),
  footer: {
    culturePoints: 18450,
    culturePointsMax: 24000,
    villagesCurrent: 4,
    villagesMax: 4,
    totalProductionPerHour: 4940,
    alliance: 'TERRA_INC',
    serverCode: 'S1',
  },
};

const meta = preview.meta({
  component: HeroView,
  parameters: {
    layout: 'fullscreen',
  },
  args: DEFAULT_HERO_VIEW_ARGS,
});

function InteractiveHeroView(args: HeroViewProps) {
  const [availablePoints, setAvailablePoints] = useState(args.heroAttributes.availablePoints);
  const [attributes, setAttributes] = useState(args.heroAttributes.attributes);

  return (
    <HeroView
      {...args}
      heroAttributes={{
        ...args.heroAttributes,
        availablePoints,
        attributes,
        onAllocatePoint: (id) => {
          if (availablePoints <= 0) return;
          setAvailablePoints((prev) => prev - 1);
          setAttributes((prev) =>
            prev.map((attr) =>
              attr.id === id ? { ...attr, points: attr.points + 1 } : attr,
            ),
          );
          args.heroAttributes.onAllocatePoint?.(id);
        },
      }}
    />
  );
}

export const Default = meta.story({
  render: (args) => <InteractiveHeroView {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Profil bohatera • Sektor taktyczny' }),
    ).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Dane bohatera' })).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Dodaj punkt do: Siła walki' }));
    await expect(args.heroAttributes.onAllocatePoint).toHaveBeenCalledWith('strength');
    await expect(
      canvas.getByRole('heading', { name: 'Rozdział punktów (Dostępne punkty: 3)' }),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Powrót do osady' }));
    await expect(args.onBackToVillage).toHaveBeenCalled();
  },
});
