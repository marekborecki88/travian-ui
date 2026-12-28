import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { BuildQueue, type BuildQueueItem } from './BuildQueue';

const ITEMS: BuildQueueItem[] = [
  {
    id: 'b1',
    name: 'Główny budynek',
    targetLevel: 15,
    remainingTime: '00:54:12',
    progressPercent: 68,
    iconType: 'building',
  },
  {
    id: 'b2',
    name: 'Pole zboża',
    targetLevel: 10,
    remainingTime: '00:28:40',
    progressPercent: 45,
    iconType: 'crop',
  },
  {
    id: 'b3',
    name: 'Akademia',
    targetLevel: 12,
    remainingTime: '01:15:30',
    progressPercent: 22,
    iconType: 'academy',
  },
];

const meta = preview.meta({
  component: BuildQueue,
  args: {
    items: ITEMS,
    maxItems: 4,
    onAddClick: fn(),
    onCancelItem: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Kolejka budowy (3/4)' })).toBeVisible();
    await expect(canvas.getByText('Główny budynek (Poz. 15)')).toBeVisible();
    await expect(canvas.getAllByRole('progressbar')).toHaveLength(3);

    await userEvent.click(canvas.getByRole('button', { name: '+ Dodaj do kolejki' }));
    await expect(args.onAddClick).toHaveBeenCalled();

    await userEvent.click(
      canvas.getByRole('button', { name: 'Anuluj budowę: Akademia (Poz. 12)' }),
    );
    await expect(args.onCancelItem).toHaveBeenCalledWith(ITEMS[2]);
  },
});

export const QueueFull = meta.story({
  args: {
    items: ITEMS,
    maxItems: 3,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '+ Dodaj do kolejki' })).toBeDisabled();
  },
});

export const Empty = meta.story({
  args: {
    items: [],
    maxItems: 3,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Kolejka budowy jest pusta')).toBeVisible();
  },
});
