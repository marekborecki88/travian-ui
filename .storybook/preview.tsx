import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        bg: { name: 'bg', value: 'var(--bg)' },
        'code-bg': { name: 'code-bg', value: 'var(--code-bg)' },
        'social-bg': { name: 'social-bg', value: 'var(--social-bg)' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'bg' },
  },
});