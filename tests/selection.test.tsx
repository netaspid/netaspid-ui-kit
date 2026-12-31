import { StrictMode, createRef } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen, fireEvent, act } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { Autocomplete, MultiSelect, Select } from '../src'

afterEach(cleanup)
const options = [
  { value: 'fr', label: 'France', description: 'Paris' },
  { value: 'de', label: 'Germany', disabled: true },
  { value: 'gr', label: 'Greece' },
  { value: 'no', label: 'Norway' },
]
test('base/Autocomplete', async () => {
  const user = userEvent.setup()
  const change = vi.fn(),
    input = vi.fn()
  const ref = createRef<HTMLInputElement>()
  const { container } = render(
    <StrictMode>
      <form>
        <Autocomplete
          label="Country"
          options={options}
          name="country"
          ref={ref}
          onInputChange={input}
          onChange={change}
        />
        <button type="reset">Reset</button>
      </form>
    </StrictMode>,
  )
  const field = screen.getByRole('combobox', { name: 'Country' }) as HTMLInputElement
  const form = container.querySelector('form')!
  expect(field).toBe(ref.current)
  expect(screen.queryByRole('listbox')).toBeNull()
  await user.type(field, 'pari')
  expect(input).toHaveBeenLastCalledWith('pari')
  expect(screen.getAllByRole('option')).toHaveLength(1)
  expect(field.getAttribute('aria-activedescendant')).toBe(screen.getByRole('option').id)
  expect(change).not.toHaveBeenCalled()
  expect(new FormData(form).get('country')).toBeNull()
  fireEvent.keyDown(field, { key: 'Enter', isComposing: true })
  expect(change).not.toHaveBeenCalled()
  await user.keyboard('{Enter}')
  expect(field.value).toBe('France')
  expect(change.mock.calls).toEqual([['fr']])
  expect(new FormData(form).get('country')).toBe('fr')
  await user.clear(field)
  await user.keyboard('{ArrowDown}{Enter}')
  expect(field.value).toBe('Greece')
  expect(change).toHaveBeenLastCalledWith('gr')
  await user.clear(field)
  await user.type(field, 'unknown')
  expect(screen.getByRole('status').textContent).toBe('No matches')
  await user.keyboard('{Escape}')
  expect(field.value).toBe('Greece')
  expect(document.activeElement).toBe(field)
  await user.clear(field)
  await user.click(screen.getByRole('option', { name: 'Norway' }))
  expect(field.value).toBe('Norway')
  expect(document.activeElement).toBe(field)
  await user.click(screen.getByText('Reset'))
  expect(field.value).toBe('')
  expect(new FormData(form).has('country')).toBe(false)
  expect(change).toHaveBeenCalledTimes(3)
})

test('Uncommitted edits and controlled rejection preserve the selected option', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const view = (disabled = false) => (
    <Autocomplete
      options={options}
      value="fr"
      label="Country"
      error="Required"
      onChange={change}
      disabled={disabled}
    />
  )
  const { rerender } = render(view())
  const field = screen.getByRole('combobox') as HTMLInputElement
  expect(field.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id)
  await user.clear(field)
  await user.type(field, 'gre')
  await user.tab()
  expect(field.value).toBe('France')
  expect(change).not.toHaveBeenCalled()
  await user.clear(field)
  await user.type(field, 'nor{Enter}')
  expect(change.mock.calls).toEqual([['no']])
  expect(field.value).toBe('France')
  rerender(view(true))
  expect(field.disabled).toBe(true)
})

test('Select and MultiSelect use independent filters and serialize only enabled keys', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Select label="One" options={options} name="one" defaultValue="fr" />
      <MultiSelect label="Many" options={options} name="many" defaultValue={['gr', 'de']} />
    </form>,
  )
  const form = container.querySelector('form')!
  expect(screen.queryByRole('combobox')).toBeNull()
  await user.click(screen.getByRole('button', { name: /One/ }))
  await user.keyboard('nor{Enter}')
  expect(new FormData(form).get('one')).toBe('no')
  await user.click(screen.getByRole('button', { name: /Many/ }))
  expect(screen.getAllByRole('option')).toHaveLength(4)
  await user.click(screen.getByRole('option', { name: /France/ }))
  expect(new FormData(form).getAll('many')).toEqual(['gr', 'fr'])
  await act(async () => form.reset())
  expect(new FormData(form).get('one')).toBe('fr')
  expect(new FormData(form).getAll('many')).toEqual(['gr'])
})
