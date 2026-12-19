import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import '../src/tokens/tokens.css'

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  parameters: {
    a11y: {
      // Accessibility violations fail the story tests.
      test: 'error',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: { order: ['Introduction', 'Components'] },
    },
  },
})
