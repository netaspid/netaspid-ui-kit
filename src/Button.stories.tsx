import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, type ButtonSize, type ButtonVariant } from './Button'

/**
 * Кнопка для действий в интерфейсе. По умолчанию имеет тип `button`.
 * Для отправки формы укажите `type="submit"`.
 *
 * ```tsx
 * import { Button } from 'netaspid-ui-kit'
 * import 'netaspid-ui-kit/styles.css'
 * ```
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Продолжить',
    variant: 'primary',
    size: 'md',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: 'text', description: 'Текст кнопки' },
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost'] satisfies ButtonVariant[],
      description: 'Оформление кнопки',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'] satisfies ButtonSize[],
      description: 'Размер кнопки',
    },
    disabled: { control: 'boolean', description: 'Блокирует нажатия' },
    onClick: { control: false, description: 'Обработчик нажатия' },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
      description: 'Поведение кнопки в форме',
    },
    className: { control: 'text', description: 'Дополнительные CSS-классы' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = { name: 'Основная' }

export const Secondary: Story = {
  name: 'Второстепенная',
  args: { variant: 'secondary' },
}

export const Ghost: Story = {
  name: 'Без фона',
  args: { variant: 'ghost' },
}

export const Small: Story = {
  name: 'Маленькая',
  args: { size: 'sm' },
}

export const Large: Story = {
  name: 'Большая',
  args: { size: 'lg' },
}

export const Disabled: Story = {
  name: 'Отключена',
  args: { disabled: true },
}
