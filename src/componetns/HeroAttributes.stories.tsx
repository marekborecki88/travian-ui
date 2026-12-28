import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { HeroAttributes, type HeroAttributeItem } from './HeroAttributes';

const ATTRIBUTES: HeroAttributeItem[] = [
  { id: 'strength', label: 'Siła walki', points: 7, displayValue: '28', bonusText: '14 200 pkt' },
  { id: 'offense', label: 'Bonus do ataku', points: 6, displayValue: '12%', bonusText: '+12.0% dla armii' },
  { id: 'defense', label: 'Bonus do obrony', points: 5, displayValue: '10%', bonusText: '+10.0% dla armii' },
  { id: 'resources', label: 'Produkcja surowców', points: 8, displayValue: '20', bonusText: '+720/h (wszystkie)' },
];

const meta = preview.meta({
  component: HeroAttributes,
  args: {
    attributes: ATTRIBUTES,
    availablePoints: 4,
    onAllocatePoint: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Rozdział punktów (Dostępne punkty: 4)' }),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Dodaj punkt do: Siła walki' }));
    await expect(args.onAllocatePoint).toHaveBeenCalledWith('strength');
  },
});

export const NoAvailablePoints = meta.story({
  args: {
    availablePoints: 0,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Dodaj punkt do: Siła walki' }),
    ).toBeDisabled();
  },
});
