import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import App from './App';

const meta = {
  component: App,
  tags: ['ai-generated', 'needs-work'],
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: /count is 0/i });
    await userEvent.click(button);
    await expect(canvas.getByRole('button', { name: /count is 1/i })).toBeVisible();
  },
};

export const CssCheck: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /count is 0/i });
    const styles = getComputedStyle(button);
    // .counter in App.css uses var(--accent) (#aa3bff in index.css) and border-radius: 5px.
    await expect(styles.color).toBe('rgb(170, 59, 255)');
    await expect(styles.borderRadius).toBe('5px');
  },
};
