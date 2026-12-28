import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { VillageList, type VillageListItem } from './VillageList';

const VILLAGES: VillageListItem[] = [
  { id: 'v1', code: '01', name: 'NOVA TERRA', coords: '42 | -18', loyalty: 100, population: 1120 },
  { id: 'v2', code: '02', name: 'HELIOS PRIME', coords: '43 | -17', loyalty: 100, population: 840 },
  { id: 'v3', code: '03', name: 'ASTRAEA', coords: '41 | -22', loyalty: 96, population: 620 },
  { id: 'v4', code: '04', name: 'OUTPOST DELTA', coords: '45 | -15', loyalty: 100, population: 380 },
];

const meta = preview.meta({
  component: VillageList,
  args: {
    villages: VILLAGES,
    activeVillageId: 'v1',
    maxVillages: 4,
    onSelectVillage: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Lista osad (4/4)' })).toBeVisible();
    const active = canvas.getByRole('button', { name: /\[01\] NOVA TERRA/ });
    await expect(active).toHaveAttribute('aria-current', 'true');

    const nextVillage = canvas.getByRole('button', { name: /\[02\] HELIOS PRIME/ });
    await userEvent.click(nextVillage);
    await expect(args.onSelectVillage).toHaveBeenCalledWith(VILLAGES[1]);
  },
});

export const UnderAttack = meta.story({
  args: {
    villages: VILLAGES.map((v) =>
      v.id === 'v3' ? { ...v, underAttack: true, loyalty: 74 } : v,
    ),
    maxVillages: 6,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Lista osad (4/6)' })).toBeVisible();
    await expect(canvas.getByText('Atak')).toBeVisible();
  },
});

export const Empty = meta.story({
  args: {
    villages: [],
    activeVillageId: undefined,
    maxVillages: 1,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Lista osad (0/1)' })).toBeVisible();
    await expect(canvas.getByText('Brak osad na koncie')).toBeVisible();
  },
});
