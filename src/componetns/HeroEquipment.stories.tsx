import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import {
  HeroEquipment,
  type HeroBackpackItem,
  type HeroEquipmentSlot,
} from './HeroEquipment';

const EQUIPMENT_SLOTS: HeroEquipmentSlot[] = [
  { id: 'eq-armor', slotType: 'armor', slotLabel: 'Zbroja', itemName: 'Lekki Pancerz Kolczy Poz. 3', bonusText: '+12% regeneracja' },
  { id: 'eq-weapon', slotType: 'weapon', slotLabel: 'Broń (Prawa ręka)', itemName: 'Krótki Miecz Legionisty Poz. 2', bonusText: '+500 siła, +4% siła legionisty' },
  { id: 'eq-boots', slotType: 'boots', slotLabel: 'Buty', itemName: 'Buty Szybkiego Marszu Poz. 2', bonusText: '+15% prędkość armii' },
  { id: 'eq-helmet', slotType: 'helmet', slotLabel: 'Hełm', itemName: 'Hełm Świadomości Poz. 2', bonusText: '+15% PD z wyzwań' },
  { id: 'eq-shield', slotType: 'shield', slotLabel: 'Tarcza / Lewa ręka', itemName: 'Tarcza Operacyjna Poz. 2', bonusText: '+250 obrona' },
  { id: 'eq-mount', slotType: 'mount', slotLabel: 'Wierzchowiec', itemName: 'Koń Wyścigowy Poz. 2', bonusText: '+100% prędkość bohatera' },
];

const BACKPACK_SLOTS: HeroBackpackItem[] = [
  {
    id: 'bp-1',
    name: 'Maści lecznicze',
    quantity: 32,
    shortEffect: 'Regeneracja +1% HP',
    description: 'Przywraca 1% zdrowia bohatera na sztukę. Użycie natychmiastowe.',
    iconType: 'potion',
    usable: true,
  },
  {
    id: 'bp-2',
    name: 'Klatki chwytne',
    quantity: 14,
    shortEffect: 'Pojmanie dzikich bestii',
    description: 'Pozwala pojmać zwierzęta w oazach do obrony osady.',
    iconType: 'cage',
  },
  {
    id: 'bp-3',
    name: 'Zwoje wiedzy',
    quantity: 5,
    shortEffect: '+160 PD bohatera',
    description: 'Natychmiast dodaje 160 punktów doświadczenia za sztukę.',
    iconType: 'scroll',
    usable: true,
  },
  {
    id: 'bp-4',
    name: 'Księga mądrości',
    quantity: 1,
    shortEffect: 'Reset punktów atrybutów',
    description: 'Pozwala na ponowne rozdzielenie wszystkich punktów atrybutów.',
    iconType: 'book',
    usable: true,
  },
  {
    id: 'bp-5',
    name: 'Zasoby drewna',
    quantity: 12,
    shortEffect: '+3 000 Drewno',
    description: 'Pakiet awaryjny drewna dostarczany natychmiast do magazynu.',
    iconType: 'wood',
    usable: true,
  },
  {
    id: 'bp-6',
    name: 'Zasoby zboża',
    quantity: 8,
    shortEffect: '+5 000 Zboże',
    description: 'Pakiet awaryjny zboża dostarczany natychmiast do spichlerza.',
    iconType: 'crop',
    usable: true,
  },
  {
    id: 'bp-7',
    name: 'Ulepszenie broni',
    quantity: 1,
    shortEffect: 'Dla piechoty',
    description: 'Wzmacnia parametry bojowe piechoty w osadzie.',
    iconType: 'upgrade',
  },
  { id: 'bp-8' },
];

const meta = preview.meta({
  component: HeroEquipment,
  args: {
    equipmentSlots: EQUIPMENT_SLOTS,
    backpackSlots: BACKPACK_SLOTS,
    onSelectEquipmentSlot: fn(),
    onSelectBackpackItem: fn(),
    onUseBackpackItem: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Ekwipunek taktyczny i plecak' }),
    ).toBeVisible();
    await expect(
      canvas.getByText('Przywraca 1% zdrowia bohatera na sztukę. Użycie natychmiastowe.'),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: /Zwoje wiedzy/ }));
    await expect(args.onSelectBackpackItem).toHaveBeenCalledWith(BACKPACK_SLOTS[2]);
    await expect(
      canvas.getByText('Natychmiast dodaje 160 punktów doświadczenia za sztukę.'),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Użyj' }));
    await expect(args.onUseBackpackItem).toHaveBeenCalledWith(BACKPACK_SLOTS[2]);
  },
});

export const EmptyEquipment = meta.story({
  args: {
    equipmentSlots: EQUIPMENT_SLOTS.map((slot) => ({
      ...slot,
      itemName: undefined,
      bonusText: undefined,
    })),
    backpackSlots: Array.from({ length: 8 }, (_, idx) => ({ id: `empty-${idx}` })),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('[Pusty slot]')).toHaveLength(6);
    await expect(canvas.getAllByText('[Pusty]')).toHaveLength(8);
  },
});
