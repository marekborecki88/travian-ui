import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { HeroAdventures, type HeroAdventureItem } from './HeroAdventures';

const ADVENTURES: HeroAdventureItem[] = [
  {
    id: 'adv-1',
    title: 'Sektor Zwiadowczy',
    coords: '44 | -18',
    distance: '2.1 j.',
    difficulty: 'normal',
    marchTime: '00:18:40',
    riskLabel: 'Niskie ryzyko (-4-8% HP)',
  },
  {
    id: 'adv-2',
    title: 'Porzucony Posterunek',
    coords: '41 | -20',
    distance: '3.5 j.',
    difficulty: 'hard',
    marchTime: '00:34:15',
    riskLabel: 'Średnie ryzyko (-15-22% HP)',
  },
  {
    id: 'adv-3',
    title: 'Krypta Pradawnych',
    coords: '46 | -14',
    distance: '4.8 j.',
    difficulty: 'normal',
    marchTime: '00:46:50',
    riskLabel: 'Niskie ryzyko (-6-10% HP)',
  },
];

const meta = preview.meta({
  component: HeroAdventures,
  args: {
    adventures: ADVENTURES,
    onSendHero: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Wyprawy i misje (3 dostępne)' }),
    ).toBeVisible();
    await expect(
      canvas.getByText('Brak aktywnej wyprawy. Bohater stacjonuje w osadzie.'),
    ).toBeVisible();

    const sendButtons = canvas.getAllByRole('button', { name: '[ Wyślij bohatera ]' });
    await userEvent.click(sendButtons[0]);
    await expect(args.onSendHero).toHaveBeenCalledWith(ADVENTURES[0]);
  },
});

export const ActiveExpedition = meta.story({
  args: {
    activeAdventure: {
      title: 'Sektor Zwiadowczy (44 | -18)',
      eta: '00:11:24',
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('00:11:24')).toBeVisible();
    const sendButtons = canvas.getAllByRole('button', { name: '[ Wyślij bohatera ]' });
    await expect(sendButtons[0]).toBeDisabled();
  },
});

export const Empty = meta.story({
  args: {
    adventures: [],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Brak dostępnych wypraw')).toBeVisible();
  },
});
