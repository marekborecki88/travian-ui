import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { GameLayout, type GameLayoutProps } from './GameLayout';
import type { HeroAdventureItem } from './HeroAdventures';
import type { HeroAttributeItem } from './HeroAttributes';
import type { HeroBackpackItem, HeroEquipmentSlot } from './HeroEquipment';
import { HeroView } from './HeroView';
import type { CenterSlot, ResourceSlot, ResourceType } from './VillageMap';

const RESOURCE_NAMES: Record<ResourceType, string> = {
  wood: 'Las',
  clay: 'Kopalnia gliny',
  iron: 'Kopalnia żelaza',
  crop: 'Pole zboża',
};

const REFERENCE_RESOURCE_PATTERN: ResourceType[] = [
  'wood',
  'crop',
  'clay',
  'wood',
  'iron',
  'crop',
  'iron',
  'clay',
  'crop',
  'wood',
  'iron',
  'clay',
  'crop',
  'iron',
  'iron',
  'clay',
  'wood',
  'crop',
];

const DEFAULT_RESOURCE_SLOTS: ResourceSlot[] = REFERENCE_RESOURCE_PATTERN.map(
  (resourceType, position) => ({
    kind: 'resource',
    id: position + 1,
    position,
    name: `${RESOURCE_NAMES[resourceType]} #${position + 1}`,
    resourceType,
    level: 10,
  }),
);

const DEFAULT_CENTER_SLOTS: CenterSlot[] = [
  { kind: 'center', id: 20, position: 0, name: 'Plac centralny', buildingType: 'main_building', level: 10 },
  { kind: 'center', id: 21, position: 1, name: 'Magazyn', buildingType: 'warehouse', level: 8 },
  { kind: 'center', id: 22, position: 2, name: 'Spichlerz', buildingType: 'granary', level: 7 },
  { kind: 'center', id: 23, position: 3, name: 'Rynek', buildingType: 'marketplace', level: 6 },
  { kind: 'center', id: 24, position: 4, name: 'Ambasada', buildingType: 'embassy', level: 3 },
  { kind: 'center', id: 25, position: 5, name: 'Koszary', buildingType: 'barracks', level: 10 },
  { kind: 'center', id: 26, position: 6, name: 'Akademia', buildingType: 'academy', level: 10 },
  { kind: 'center', id: 27, position: 7, name: 'Kuźnia', buildingType: 'smithy', level: 4 },
  { kind: 'center', id: 28, position: 8, name: 'Wolny slot', buildingType: 'empty', level: 0 },
  { kind: 'center', id: 29, position: 9, name: 'Stajnia', buildingType: 'stable', level: 5 },
  { kind: 'center', id: 30, position: 10, name: 'Wolny slot', buildingType: 'empty', level: 0 },
  { kind: 'center', id: 31, position: 11, name: 'Kryjówka', buildingType: 'cranny', level: 6 },
  { kind: 'center', id: 32, position: 12, name: 'Rezydencja', buildingType: 'residence', level: 10 },
  { kind: 'center', id: 33, position: 13, name: 'Wolny slot', buildingType: 'empty', level: 0 },
  { kind: 'center', id: 34, position: 14, name: 'Młyn', buildingType: 'grain_mill', level: 3 },
  { kind: 'center', id: 35, position: 15, name: 'Wolny slot', buildingType: 'empty', level: 0 },
  { kind: 'center', id: 36, position: 16, name: 'Dwór bohatera', buildingType: 'hero_mansion', level: 10 },
  { kind: 'center', id: 37, position: 17, name: 'Wolny slot', buildingType: 'empty', level: 0 },
  { kind: 'center', id: 38, position: 18, name: 'Warsztat', buildingType: 'workshop', level: 3 },
  { kind: 'center', id: 39, position: 19, name: 'Wolny slot', buildingType: 'empty', level: 0 },
];

const VILLAGES = [
  { id: 'v1', code: '01', label: '[01] NOVA TERRA', name: 'NOVA TERRA', coords: '42 | -18', loyalty: 100, population: 1120 },
  { id: 'v2', code: '02', label: '[02] HELIOS PRIME', name: 'HELIOS PRIME', coords: '43 | -17', loyalty: 100, population: 840 },
  { id: 'v3', code: '03', label: '[03] ASTRAEA', name: 'ASTRAEA', coords: '41 | -22', loyalty: 96, population: 620 },
  { id: 'v4', code: '04', label: '[04] OUTPOST DELTA', name: 'OUTPOST DELTA', coords: '45 | -15', loyalty: 100, population: 380 },
];

const DEFAULT_ARGS: GameLayoutProps = {
  topBar: {
    villages: VILLAGES.map(({ id, label, coords }) => ({ id, label, coords })),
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
    onSelectVillage: fn(),
    onMessagesClick: fn(),
    onReportsClick: fn(),
    onSettingsClick: fn(),
    onProfileClick: fn(),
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
    onOpenProfile: fn(),
  },
  unitMovements: {
    movements: [
      {
        id: 'm1',
        type: 'incoming_attack',
        label: 'Atak przychodzący',
        eta: '00:14:32',
        detail: '120 katapult, gracz: VORTEX',
      },
      {
        id: 'm2',
        type: 'reinforcement',
        label: 'Posiłki',
        eta: '01:08:15',
        detail: 'Nova Terra II → [01] Nova Terra',
      },
      {
        id: 'm3',
        type: 'expedition',
        label: 'Wyprawa',
        eta: '00:42:10',
        detail: 'Zwiad taktyczny',
      },
    ],
    merchants: { active: 2, total: 5, label: 'Zasoby w drodze' },
    onSelectMovement: fn(),
  },
  unitList: {
    units: [
      { id: 'u1', name: 'Legioniści', count: 1240, iconType: 'infantry' },
      { id: 'u2', name: 'Pretorianie', count: 860, iconType: 'defender' },
      { id: 'u3', name: 'Equites Imperatoris', count: 310, iconType: 'cavalry' },
      { id: 'u4', name: 'Equites Caesaris', count: 145, iconType: 'heavy_cavalry' },
      { id: 'u5', name: 'Katapulty', count: 45, iconType: 'catapult' },
      { id: 'u6', name: 'Tarany', count: 22, iconType: 'ram' },
      { id: 'u7', name: 'Zwiadowcy', count: 110, iconType: 'scout' },
      { id: 'u8', name: 'Osadnicy', count: 3, maxCount: 3, iconType: 'settler' },
      { id: 'u9', name: 'Senator / Wódz', count: 1, iconType: 'chief' },
    ],
    upkeepPerHour: 1840,
  },
  buildQueue: {
    items: [
      { id: 'b1', name: 'Główny budynek', targetLevel: 15, remainingTime: '00:54:12', progressPercent: 68, iconType: 'building' },
      { id: 'b2', name: 'Pole zboża', targetLevel: 10, remainingTime: '00:28:40', progressPercent: 45, iconType: 'crop' },
      { id: 'b3', name: 'Akademia', targetLevel: 12, remainingTime: '01:15:30', progressPercent: 22, iconType: 'academy' },
    ],
    onAddClick: fn(),
    onCancelItem: fn(),
  },
  villageMap: {
    villageName: 'Nova Terra',
    resourceSlots: DEFAULT_RESOURCE_SLOTS,
    centerSlots: DEFAULT_CENTER_SLOTS,
    wallSlot: { kind: 'wall', id: 99, name: 'Mur miejski', level: 10 },
    rallyPointSlot: { kind: 'rally_point', id: 100, name: 'Punkt zbiórki', level: 10 },
    selectedSlotId: 25,
    showLevels: true,
    onSelectSlot: fn(),
  },
  onGalaxyMapClick: fn(),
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
  component: GameLayout,
  parameters: {
    layout: 'fullscreen',
  },
  args: DEFAULT_ARGS,
});

const HERO_ATTRIBUTES: HeroAttributeItem[] = [
  { id: 'strength', label: 'Siła walki', points: 7, displayValue: '28', bonusText: '14 200 pkt' },
  { id: 'offense', label: 'Bonus do ataku', points: 6, displayValue: '12%', bonusText: '+12.0% dla armii' },
  { id: 'defense', label: 'Bonus do obrony', points: 5, displayValue: '10%', bonusText: '+10.0% dla armii' },
  { id: 'resources', label: 'Produkcja surowców', points: 8, displayValue: '20', bonusText: '+720/h (wszystkie)' },
];

const HERO_EQUIPMENT: HeroEquipmentSlot[] = [
  { id: 'eq-armor', slotType: 'armor', slotLabel: 'Zbroja', itemName: 'Lekki Pancerz Kolczy Poz. 3', bonusText: '+12% regeneracja' },
  { id: 'eq-weapon', slotType: 'weapon', slotLabel: 'Broń (Prawa ręka)', itemName: 'Krótki Miecz Legionisty Poz. 2', bonusText: '+500 siła, +4% siła legionisty' },
  { id: 'eq-boots', slotType: 'boots', slotLabel: 'Buty', itemName: 'Buty Szybkiego Marszu Poz. 2', bonusText: '+15% prędkość armii' },
  { id: 'eq-helmet', slotType: 'helmet', slotLabel: 'Hełm', itemName: 'Hełm Świadomości Poz. 2', bonusText: '+15% PD z wyzwań' },
  { id: 'eq-shield', slotType: 'shield', slotLabel: 'Tarcza / Lewa ręka', itemName: 'Tarcza Operacyjna Poz. 2', bonusText: '+250 obrona' },
  { id: 'eq-mount', slotType: 'mount', slotLabel: 'Wierzchowiec', itemName: 'Koń Wyścigowy Poz. 2', bonusText: '+100% prędkość bohatera' },
];

const HERO_BACKPACK: HeroBackpackItem[] = [
  { id: 'bp-1', name: 'Maści lecznicze', quantity: 32, shortEffect: 'Regeneracja +1% HP', description: 'Przywraca 1% zdrowia bohatera na sztukę. Użycie natychmiastowe.', iconType: 'potion', usable: true },
  { id: 'bp-2', name: 'Klatki chwytne', quantity: 14, shortEffect: 'Pojmanie dzikich bestii', description: 'Pozwala pojmać zwierzęta w oazach do obrony osady.', iconType: 'cage' },
  { id: 'bp-3', name: 'Zwoje wiedzy', quantity: 5, shortEffect: '+160 PD bohatera', description: 'Natychmiast dodaje 160 punktów doświadczenia za sztukę.', iconType: 'scroll', usable: true },
  { id: 'bp-4', name: 'Księga mądrości', quantity: 1, shortEffect: 'Reset punktów atrybutów', description: 'Pozwala na ponowne rozdzielenie wszystkich punktów atrybutów.', iconType: 'book', usable: true },
  { id: 'bp-5', name: 'Zasoby drewna', quantity: 12, shortEffect: '+3 000 Drewno', description: 'Pakiet awaryjny drewna dostarczany do magazynu.', iconType: 'wood', usable: true },
  { id: 'bp-6', name: 'Zasoby zboża', quantity: 8, shortEffect: '+5 000 Zboże', description: 'Pakiet awaryjny zboża dostarczany do spichlerza.', iconType: 'crop', usable: true },
  { id: 'bp-7', name: 'Ulepszenie broni', quantity: 1, shortEffect: 'Dla piechoty', description: 'Wzmacnia parametry bojowe piechoty w osadzie.', iconType: 'upgrade' },
  { id: 'bp-8' },
];

const HERO_ADVENTURES: HeroAdventureItem[] = [
  { id: 'adv-1', title: 'Sektor Zwiadowczy', coords: '44 | -18', distance: '2.1 j.', difficulty: 'normal', marchTime: '00:18:40', riskLabel: 'Niskie ryzyko (-4-8% HP)' },
  { id: 'adv-2', title: 'Porzucony Posterunek', coords: '41 | -20', distance: '3.5 j.', difficulty: 'hard', marchTime: '00:34:15', riskLabel: 'Średnie ryzyko (-15-22% HP)' },
  { id: 'adv-3', title: 'Krypta Pradawnych', coords: '46 | -14', distance: '4.8 j.', difficulty: 'normal', marchTime: '00:46:50', riskLabel: 'Niskie ryzyko (-6-10% HP)' },
];

function InteractiveGameLayout(args: GameLayoutProps) {
  const [activeView, setActiveView] = useState<'village' | 'hero'>('village');
  const [activeVillageId, setActiveVillageId] = useState(args.topBar.activeVillageId ?? 'v1');
  const [selectedSlotId, setSelectedSlotId] = useState<number | undefined>(
    args.villageMap.selectedSlotId,
  );
  const activeVillage = VILLAGES.find((v) => v.id === activeVillageId) ?? VILLAGES[0];

  const syncedTopBar = {
    ...args.topBar,
    activeVillageId,
    onSelectVillage: (id: string) => {
      setActiveVillageId(id);
      args.topBar.onSelectVillage?.(id);
    },
  };

  const syncedHeroStatus = {
    ...args.heroStatus,
    locationLabel: `W osadzie: ${activeVillage.label}`,
    onOpenProfile: () => {
      setActiveView('hero');
      args.heroStatus.onOpenProfile?.();
    },
  };

  if (activeView === 'hero') {
    return (
      <HeroView
        topBar={syncedTopBar}
        heroStatus={syncedHeroStatus}
        heroAttributes={{
          attributes: HERO_ATTRIBUTES,
          availablePoints: 4,
          onAllocatePoint: fn(),
        }}
        heroEquipment={{
          equipmentSlots: HERO_EQUIPMENT,
          backpackSlots: HERO_BACKPACK,
        }}
        heroAdventures={{
          adventures: HERO_ADVENTURES,
          onSendHero: fn(),
        }}
        onBackToVillage={() => setActiveView('village')}
        footer={args.footer}
      />
    );
  }

  return (
    <GameLayout
      {...args}
      topBar={syncedTopBar}
      heroStatus={syncedHeroStatus}
      villageMap={{
        ...args.villageMap,
        villageName: activeVillage.name,
        selectedSlotId,
        onSelectSlot: (slot) => {
          setSelectedSlotId(slot.id);
          args.villageMap.onSelectSlot?.(slot);
        },
      }}
    />
  );
}

export const Default = meta.story({
  render: (args) => <InteractiveGameLayout {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Widok strukturalny osady' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Dane bohatera' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Osada: NOVA TERRA' })).toBeVisible();
    await expect(canvas.getByRole('alert')).toHaveTextContent('Atak / ruchy wojsk');

    await userEvent.click(canvas.getByRole('button', { name: /Aktywna osada: \[01\] NOVA TERRA/ }));
    await userEvent.click(canvas.getByRole('option', { name: /\[02\] HELIOS PRIME/ }));
    await expect(args.topBar.onSelectVillage).toHaveBeenCalledWith('v2');
    await expect(canvas.getByRole('heading', { name: 'Osada: HELIOS PRIME' })).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Profil' }));
    await expect(args.heroStatus.onOpenProfile).toHaveBeenCalled();
    await expect(
      canvas.getByRole('heading', { name: 'Profil bohatera • Sektor taktyczny' }),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Powrót do osady' }));
    await expect(canvas.getByRole('heading', { name: 'Widok strukturalny osady' })).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Mapa galaktyki' }));
    await expect(args.onGalaxyMapClick).toHaveBeenCalled();
  },
});

export const CustomCenterView = meta.story({
  args: {
    centerTitle: 'Mapa galaktyki',
    onGalaxyMapClick: undefined,
    children: (
      <div
        style={{
          width: '100%',
          minHeight: 360,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          border: '1px dashed rgba(92, 225, 255, 0.45)',
          color: '#b9e4f2',
          background: 'rgba(6, 18, 30, 0.72)',
          padding: 24,
          textAlign: 'center',
        }}
      >
        Slot na inny widok aplikacji (np. mapa galaktyki, raporty, rynek)
      </div>
    ),
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Slot na inny widok aplikacji (np. mapa galaktyki, raporty, rynek)'),
    ).toBeVisible();
  },
});
