import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { UnitMovements, type UnitMovementItem } from './UnitMovements';

const MOVEMENTS: UnitMovementItem[] = [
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
];

const meta = preview.meta({
  component: UnitMovements,
  args: {
    movements: MOVEMENTS,
    merchants: { active: 2, total: 5, label: 'Zasoby w drodze' },
    onSelectMovement: fn(),
  },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('Atak / ruchy wojsk');
    await expect(canvas.getByText('00:14:32')).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: /Atak przychodzący/ }));
    await expect(args.onSelectMovement).toHaveBeenCalledWith(MOVEMENTS[0]);
  },
});

export const Peaceful = meta.story({
  args: {
    movements: MOVEMENTS.filter((m) => m.type !== 'incoming_attack'),
    merchants: { active: 0, total: 5, label: 'Gotowi' },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('alert')).toBeNull();
    await expect(canvas.getByText('01:08:15')).toBeVisible();
  },
});

export const Empty = meta.story({
  args: {
    movements: [],
    merchants: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Brak aktywnych ruchów wojsk')).toBeVisible();
  },
});
