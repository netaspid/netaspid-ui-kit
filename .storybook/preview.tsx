import type { Preview } from '@storybook/react-vite'
import catalog from '../mockups/tokens/catalog.json'
import '../src/styles.css'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  initialGlobals: { uiStyle: 'enterprise', uiTheme: 'light', density: 'regular' },
  globalTypes: {
    uiStyle: {
      description: 'Стиль',
      toolbar: {
        dynamicTitle: true,
        items: Object.entries(catalog.styles).map(([value, style]) => ({ value, title: style.name })),
      },
    },
    uiTheme: {
      description: 'Тема',
      toolbar: {
        dynamicTitle: true,
        items: Object.entries(catalog.themes).map(([value, title]) => ({ value, title })),
      },
    },
    density: {
      description: 'Плотность',
      toolbar: {
        dynamicTitle: true,
        items: [
          { value: 'compact', title: 'Компактная' },
          { value: 'regular', title: 'Обычная' },
          { value: 'relaxed', title: 'Свободная' },
        ],
      },
    },
  },
  decorators: [
    (Story, { globals }) => (
      <div
        className="kit-preview"
        data-style={globals.uiStyle}
        data-theme={globals.uiTheme}
        data-density={globals.density}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: { codePanel: true },
  },
}

export default preview
