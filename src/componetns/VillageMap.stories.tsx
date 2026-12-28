import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import {
  VillageMap,
  type CenterSlot,
  type RallyPointSlot,
  type ResourceSlot,
  type ResourceType,
  type WallSlot,
} from './VillageMap';

const RESOURCE_NAMES: Record<ResourceType, string> = {
  wood: 'Las',
  clay: 'Kopalnia gliny',
  iron: 'Kopalnia żelaza',
  crop: 'Pole zboża',
};

/** Układ 18 pól surowcowych odpowiadający kolejności z załączonej wizualizacji (od 12:00 zgodnie z ruchem wskazówek zegara) */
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

const CROPPER_15_PATTERN: ResourceType[] = [
  'crop',
  'crop',
  'crop',
  'wood',
  'crop',
  'crop',
  'crop',
  'clay',
  'crop',
  'crop',
  'crop',
  'crop',
  'iron',
  'crop',
  'crop',
  'crop',
  'crop',
  'crop',
];

function createResourceSlots(pattern: ResourceType[], levels: number[]): ResourceSlot[] {
  return pattern.map((resourceType, position) => ({
    kind: 'resource',
    id: position + 1,
    position,
    name: `${RESOURCE_NAMES[resourceType]} #${position + 1}`,
    resourceType,
    level: levels[position] ?? 0,
  }));
}

function createDefaultCenterSlots(): CenterSlot[] {
  return [
    { kind: 'center', id: 20, position: 0, name: 'Główny budynek', buildingType: 'main_building', level: 10 },
    { kind: 'center', id: 21, position: 1, name: 'Magazyn', buildingType: 'warehouse', level: 8 },
    { kind: 'center', id: 22, position: 2, name: 'Spichlerz', buildingType: 'granary', level: 7 },
    { kind: 'center', id: 23, position: 3, name: 'Koszary', buildingType: 'barracks', level: 5 },
    { kind: 'center', id: 24, position: 4, name: 'Stajnia', buildingType: 'stable', level: 4 },
    { kind: 'center', id: 25, position: 5, name: 'Rynek', buildingType: 'marketplace', level: 6 },
    { kind: 'center', id: 26, position: 6, name: 'Akademia', buildingType: 'academy', level: 5 },
    { kind: 'center', id: 27, position: 7, name: 'Kuźnia', buildingType: 'smithy', level: 4 },
    { kind: 'center', id: 28, position: 8, name: 'Wolny slot', buildingType: 'empty', level: 0 },
    { kind: 'center', id: 29, position: 9, name: 'Ambasada', buildingType: 'embassy', level: 3 },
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
}

function createStarterCenterSlots(): CenterSlot[] {
  return Array.from({ length: 20 }, (_, position) =>
    position === 0
      ? {
          kind: 'center' as const,
          id: 20,
          position: 0,
          name: 'Główny budynek',
          buildingType: 'main_building' as const,
          level: 1,
        }
      : {
          kind: 'center' as const,
          id: 20 + position,
          position,
          name: 'Wolny slot',
          buildingType: 'empty' as const,
          level: 0,
        },
  );
}

const DEFAULT_RESOURCE_SLOTS = createResourceSlots(
  REFERENCE_RESOURCE_PATTERN,
  [7, 6, 5, 6, 7, 5, 6, 7, 5, 8, 6, 7, 5, 6, 7, 6, 8, 5],
);

const DEFAULT_CENTER_SLOTS = createDefaultCenterSlots();

const DEFAULT_WALL_SLOT: WallSlot = {
  kind: 'wall',
  id: 99,
  name: 'Mur miejski',
  level: 8,
};

const DEFAULT_RALLY_POINT_SLOT: RallyPointSlot = {
  kind: 'rally_point',
  id: 100,
  name: 'Punkt zbiórki',
  level: 5,
};

const meta = preview.meta({
  component: VillageMap,
  args: {
    villageName: 'Stolica',
    resourceSlots: DEFAULT_RESOURCE_SLOTS,
    centerSlots: DEFAULT_CENTER_SLOTS,
    wallSlot: DEFAULT_WALL_SLOT,
    rallyPointSlot: DEFAULT_RALLY_POINT_SLOT,
    showLevels: true,
    onSelectSlot: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Osada: Stolica' })).toBeVisible();
    await expect(canvas.getByText('18 pól surowcowych · 20 slotów w centrum')).toBeVisible();
    await expect(canvas.getAllByRole('button')).toHaveLength(40);

    const resourceSlot = canvas.getByRole('button', { name: 'Las #1 (Poziom 7)' });
    await userEvent.click(resourceSlot);
    await expect(args.onSelectSlot).toHaveBeenCalledWith(DEFAULT_RESOURCE_SLOTS[0]);

    const mainBuilding = canvas.getByRole('button', { name: 'Główny budynek (Poziom 10)' });
    await userEvent.click(mainBuilding);
    await expect(args.onSelectSlot).toHaveBeenCalledWith(DEFAULT_CENTER_SLOTS[0]);

    const wall = canvas.getByRole('button', { name: 'Mur miejski (Poziom 8)' });
    await userEvent.click(wall);
    await expect(args.onSelectSlot).toHaveBeenCalledWith(DEFAULT_WALL_SLOT);

    const rallyPoint = canvas.getByRole('button', { name: 'Punkt zbiórki (Poziom 5)' });
    await userEvent.click(rallyPoint);
    await expect(args.onSelectSlot).toHaveBeenCalledWith(DEFAULT_RALLY_POINT_SLOT);
  },
});

export const CleanBlueprint = meta.story({
  args: {
    villageName: 'Schemat Osady',
    showLevels: false,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Mapa osady Schemat Osady' })).toBeVisible();
  },
});

export const Cropper15 = meta.story({
  args: {
    villageName: 'Zbożowa 15',
    resourceSlots: createResourceSlots(
      CROPPER_15_PATTERN,
      [10, 10, 10, 6, 10, 10, 10, 6, 10, 10, 10, 10, 6, 10, 10, 10, 10, 10],
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Osada: Zbożowa 15' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Pole zboża #1 (Poziom 10)' })).toBeVisible();
  },
});

export const NewVillage = meta.story({
  args: {
    villageName: 'Nowa Osada',
    resourceSlots: createResourceSlots(REFERENCE_RESOURCE_PATTERN, Array(18).fill(0)),
    centerSlots: createStarterCenterSlots(),
    wallSlot: { kind: 'wall', id: 99, name: 'Mur miejski', level: 0 },
    rallyPointSlot: { kind: 'rally_point', id: 100, name: 'Punkt zbiórki', level: 1 },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Osada: Nowa Osada' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Główny budynek (Poziom 1)' })).toBeVisible();
  },
});

export const SelectedRallyPoint = meta.story({
  args: {
    villageName: 'Stolica',
    selectedSlotId: DEFAULT_RALLY_POINT_SLOT.id,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Punkt zbiórki')).toBeVisible();
    await expect(canvas.getByText('Punkt zbiórki · Stała pozycja · Poziom 5')).toBeVisible();
  },
});
