import type { Preview } from '@storybook/react-vite'
import '../src/styles.css'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { codePanel: true },
  },
}

export default preview
