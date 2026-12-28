import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { HeroStatus } from './HeroStatus';

const meta = preview.meta({
  component: HeroStatus,
  args: {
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
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Dane bohatera' })).toBeVisible();
    await expect(canvas.getByText('Poziom 18')).toBeVisible();
    await expect(canvas.getByText('88%')).toBeVisible();
    await expect(canvas.getByRole('progressbar', { name: 'Zdrowie bohatera' })).toHaveAttribute(
      'aria-valuenow',
      '84',
    );

    await userEvent.click(canvas.getByRole('button', { name: /Zmień produkcję bohatera/ }));
    await expect(args.onCycleProduction).toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('button', { name: 'Profil' }));
    await expect(args.onOpenProfile).toHaveBeenCalled();
  },
});

export const CriticalHealthOnExpedition = meta.story({
  args: {
    healthPercent: 18,
    locationLabel: 'Wyprawa: Sektor Zwiadowczy',
    statusLabel: 'Powrót za 00:12:40',
    productionLabel: 'Zboże',
    productionPerHour: 1200,
    onOpenProfile: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('18%')).toBeVisible();
    await expect(canvas.getByText('Powrót za 00:12:40')).toBeVisible();
  },
});

export const ReadOnly = meta.story({
  args: {
    onCycleProduction: undefined,
    onOpenProfile: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole('button')).toHaveLength(0);
    await expect(canvas.getByText(/Wszystkie surowce/)).toBeVisible();
  },
});
