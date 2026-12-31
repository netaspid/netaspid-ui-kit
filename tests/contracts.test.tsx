import { StrictMode } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, fireEvent, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { PanelEditor, Account, Button, Tooltip, LocaleProvider, Input } from '../src'

afterEach(cleanup)

test('views/Account', () => {
  const change = vi.fn()
  const profile = { name: 'Anna', notifications: false }
  const tree = (lang: string) => (
    <StrictMode>
      <LocaleProvider locale={lang} messages={lang === 'de' ? { Notifications: 'Hinweise' } : {}}>
        <Account initialState={{ ...profile }} onChange={change} />
      </LocaleProvider>
    </StrictMode>
  )
  expect(renderToString(tree('en'))).toContain('Anna')
  const view = render(tree('en'))
  const name = screen.getByDisplayValue('Anna')
  const toggle = screen.getByRole('switch') as HTMLInputElement
  expect(toggle.checked).toBe(false)
  name.focus()
  fireEvent.change(name, { target: { value: 'Alex' } })
  expect(change.mock.calls).toEqual([[{ name: 'Alex', notifications: false }]])
  view.rerender(tree('de'))
  expect(document.activeElement).toBe(name)
  expect(screen.getByDisplayValue('Alex')).toBe(name)
  fireEvent.click(screen.getByRole('switch', { name: 'Hinweise' }))
  expect(change).toHaveBeenLastCalledWith({ name: 'Alex', notifications: true })
  expect(change).toHaveBeenCalledTimes(2)
  view.rerender(<Account value={profile} onChange={change} />)
  fireEvent.change(screen.getByDisplayValue('Anna'), { target: { value: '' } })
  expect(screen.getByDisplayValue('Anna')).toBeTruthy()
  expect(change).toHaveBeenLastCalledWith({ name: '', notifications: false })
})

test('Tooltip describes the existing trigger, closes on Escape and retains focus', () => {
  render(
    <Tooltip content="Help">
      <Button aria-describedby="hint">More</Button>
    </Tooltip>,
  )
  const button = screen.getByRole('button')
  fireEvent.focus(button)
  expect(button.getAttribute('aria-describedby')).toBe('hint ' + screen.getByRole('tooltip').id)
  fireEvent.keyDown(button, { key: 'Escape' })
  expect(screen.queryByRole('tooltip')).toBeNull()
})

test('Native submission, busy protection, reset and validation', () => {
  const save = vi.fn()
  const form = (busy: boolean) => (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        save()
      }}
    >
      <Input label="Name" defaultValue="Anna" error="Required" />
      <Button type="submit" loading={busy}>
        Save
      </Button>
      <Button type="reset">Reset</Button>
    </form>
  )
  const view = render(form(false))
  const field = screen.getByLabelText('Name') as HTMLInputElement
  expect(field.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id)
  fireEvent.change(field, { target: { value: 'Alex' } })
  fireEvent.click(screen.getByText('Save'))
  view.rerender(form(true))
  fireEvent.click(screen.getByText('Save'))
  expect(save).toHaveBeenCalledTimes(1)
  fireEvent.click(screen.getByText('Reset'))
  expect(field.value).toBe('Anna')
})

test('A controlled editor keeps its undo history until the parent accepts the change', () => {
  const initial = { title: 'Draft', color: '#145bfa' }
  const change = vi.fn()
  const tree = (value: typeof initial) => <PanelEditor label="Panel" value={value} onChange={change} />
  const { rerender } = render(tree(initial))
  const button = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement
  fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Revision' } })
  fireEvent.click(button('Save'))
  expect(button('Undo').disabled).toBe(true)
  expect(screen.getByDisplayValue('Draft')).toBeTruthy()
  const accepted = change.mock.calls[0][0]
  rerender(tree(accepted))
  expect(button('Undo').disabled).toBe(false)
  fireEvent.click(button('Undo'))
  expect(change).toHaveBeenLastCalledWith(initial)
  expect(button('Undo').disabled).toBe(false)
  expect(button('Redo').disabled).toBe(true)
  rerender(tree(initial))
  expect(button('Redo').disabled).toBe(false)
  fireEvent.click(button('Redo'))
  expect(change).toHaveBeenLastCalledWith(accepted)
  rerender(tree(accepted))
  expect(screen.getByDisplayValue('Revision')).toBeTruthy()
})
