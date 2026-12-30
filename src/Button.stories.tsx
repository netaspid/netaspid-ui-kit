import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { fn } from 'storybook/test'
import catalog from '../mockups/tokens/catalog.json'
import shared from '../mockups/tokens/shared.json'
import { Button, type ButtonSize, type ButtonVariant } from './Button'

const variants: ButtonVariant[] = ['primary', 'secondary', 'ghost', 'danger']
const sizes = {
  '2xs': '2XS', xs: 'XS', sm: 'S', md: 'M', lg: 'L', xl: 'XL', '2xl': '2XL',
} satisfies Record<ButtonSize, keyof typeof shared.sizes>
const plus = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round">
    <path d="M12 4v16M4 12h16" />
  </svg>
)

/**
 * Кнопка для действий в интерфейсе. По умолчанию имеет тип `button`.
 * Для отправки формы укажите `type="submit"`.
 * Без явного размера кнопка следует плотности контейнера.
 * При `loading` сохраняет фокус и блокирует повторные нажатия.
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
    disabled: false,
    loading: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: 'text', description: 'Текст кнопки' },
    variant: {
      control: 'inline-radio',
      options: variants,
      description: 'Оформление кнопки',
    },
    size: {
      control: 'select',
      options: Object.keys(sizes),
      description: 'Размер кнопки. Без значения зависит от плотности',
    },
    icon: { control: false, description: 'Декоративная иконка' },
    iconPosition: { control: 'inline-radio', options: ['leading', 'trailing'] },
    loading: { control: 'boolean', description: 'Показывает ожидание и блокирует повторное действие' },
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

export const Danger: Story = {
  name: 'Опасное действие',
  args: { variant: 'danger', children: 'Удалить' },
}

export const Loading: Story = {
  name: 'Ожидание',
  args: { loading: true, children: 'Сохранить' },
}

export const WithIcon: Story = {
  name: 'С иконкой',
  args: { icon: plus, children: 'Создать том', iconPosition: 'leading' },
}

export const Sizes: Story = {
  name: 'Все размеры',
  render: () => (
    <div className="button-examples">
      {Object.entries(sizes).map(([size, label]) => {
        return (
          <div key={size}>
            <Button size={size as ButtonSize} icon={plus}>{label}</Button>
            <span>{shared.sizes[label].height} px</span>
          </div>
        )
      })}
    </div>
  ),
}

export const Variants: Story = {
  name: 'Все варианты',
  render: () => (
    <div className="button-examples">
      {variants.map(variant => (
        <Button key={variant} variant={variant}>{variant}</Button>
      ))}
    </div>
  ),
}

export const Comparison: Story = {
  name: 'Сравнение стилей',
  args: { children: 'Создать том' },
  render: (args, { globals }) => (
    <div className="button-comparison">
      {Object.entries(catalog.styles).map(([style, { name }]) => (
        <section key={style} data-style={style} data-theme={globals.uiTheme}>
          <h2>{name}</h2>
          <div className="button-examples">
            <Button {...args} icon={plus} />
            <Button variant="secondary">Отмена</Button>
          </div>
        </section>
      ))}
    </div>
  ),
}

function CreateVolume() {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')

  useEffect(() => {
    if (state !== 'loading') return
    const timer = setTimeout(() => setState('done'), 900)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <div className="button-scenario">
      <div className="button-examples">
        <Button icon={plus} loading={state === 'loading'} onClick={() => setState('loading')}>
          {state === 'loading' ? 'Ожидание' : 'Создать том'}
        </Button>
        <Button variant="secondary" onClick={() => setState('idle')}>Отмена</Button>
      </div>
      <span role="status">{state === 'done' && 'Том создан'}</span>
    </div>
  )
}

export const Action: Story = {
  name: 'Создание тома',
  render: () => <CreateVolume />,
}
