import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { TopBar, type ResourceSummary, type TopBarVillageOption } from './TopBar';

const VILLAGES: TopBarVillageOption[] = [
  { id: 'v1', label: '[01] NOVA TERRA', coords: '42 | -18' },
  { id: 'v2', label: '[02] HELIOS PRIME', coords: '43 | -17' },
  { id: 'v3', label: '[03] ASTRAEA', coords: '41 | -22' },
  { id: 'v4', label: '[04] OUTPOST DELTA', coords: '45 | -15' },
];

const RESOURCES: ResourceSummary[] = [
  { type: 'wood', label: 'Drewno', amount: 48250, capacity: 80000, productionPerHour: 1450 },
  { type: 'clay', label: 'Glina', amount: 51900, capacity: 80000, productionPerHour: 1450 },
  { type: 'iron', label: 'Żelazo', amount: 39400, capacity: 80000, productionPerHour: 1200 },
  { type: 'crop', label: 'Zboże', amount: 62100, capacity: 80000, productionPerHour: 840 },
];

const meta = preview.meta({
  component: TopBar,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    villages: VILLAGES,
    activeVillageId: 'v1',
    resources: RESOURCES,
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
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const selector = canvas.getByRole('button', {
      name: /Aktywna osada: \[01\] NOVA TERRA/,
    });
    await expect(selector).toBeVisible();

    await userEvent.click(selector);
    const secondVillage = canvas.getByRole('option', { name: /\[02\] HELIOS PRIME/ });
    await expect(secondVillage).toBeVisible();
    await userEvent.click(secondVillage);
    await expect(args.onSelectVillage).toHaveBeenCalledWith('v2');

    await userEvent.click(canvas.getByRole('button', { name: /Wiadomości \(1\)/ }));
    await expect(args.onMessagesClick).toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('button', { name: /Raporty \(2\)/ }));
    await expect(args.onReportsClick).toHaveBeenCalled();
  },
});

export const FullWarehouseAndDeficit = meta.story({
  args: {
    resources: [
      { type: 'wood', label: 'Drewno', amount: 80000, capacity: 80000, productionPerHour: 1450 },
      { type: 'clay', label: 'Glina', amount: 79800, capacity: 80000, productionPerHour: 1450 },
      { type: 'iron', label: 'Żelazo', amount: 80000, capacity: 80000, productionPerHour: 1200 },
      { type: 'crop', label: 'Zboże', amount: 1200, capacity: 80000, productionPerHour: -240 },
    ],
    freeCrop: { current: -240, max: 2660 },
    unreadMessages: 0,
    unreadReports: 14,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('-240')).toBeVisible();
    await expect(canvas.getByRole('button', { name: /Raporty \(14\)/ })).toBeVisible();
  },
});

export const NoVillages = meta.story({
  args: {
    villages: [],
    activeVillageId: '',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Wybierz osadę' })).toBeDisabled();
  },
});
