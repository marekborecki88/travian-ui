import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { UnitList, type UnitListItem } from './UnitList';

const UNITS: UnitListItem[] = [
  { id: 'u1', name: 'Legioniści', count: 1240, iconType: 'infantry' },
  { id: 'u2', name: 'Pretorianie', count: 860, iconType: 'defender' },
  { id: 'u3', name: 'Equites Imperatoris', count: 310, iconType: 'cavalry' },
  { id: 'u4', name: 'Equites Caesaris', count: 145, iconType: 'heavy_cavalry' },
  { id: 'u5', name: 'Katapulty', count: 45, iconType: 'catapult' },
  { id: 'u6', name: 'Tarany', count: 22, iconType: 'ram' },
  { id: 'u7', name: 'Zwiadowcy', count: 110, iconType: 'scout' },
  { id: 'u8', name: 'Osadnicy', count: 3, maxCount: 3, iconType: 'settler' },
  { id: 'u9', name: 'Senator / Wódz', count: 1, iconType: 'chief' },
];

const meta = preview.meta({
  component: UnitList,
  args: {
    units: UNITS,
    upkeepPerHour: 1840,
    onSelectUnit: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Garnizon i wojsko' })).toBeVisible();
    await expect(canvas.getByText(/1\s840 zboża\/h/)).toBeVisible();
    await expect(canvas.getByText('3 / 3')).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: /Legioniści/ }));
    await expect(args.onSelectUnit).toHaveBeenCalledWith(UNITS[0]);
  },
});

export const ReadOnly = meta.story({
  args: {
    units: UNITS.slice(0, 4),
    upkeepPerHour: 980,
    onSelectUnit: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole('button')).toHaveLength(0);
    await expect(canvas.getByText('Pretorianie:')).toBeVisible();
  },
});

export const Empty = meta.story({
  args: {
    units: [],
    upkeepPerHour: 0,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Brak jednostek w osadzie')).toBeVisible();
  },
});
