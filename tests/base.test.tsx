import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import * as Kit from '../src'
import { shapes } from '../src/base/icons/geometry'

afterEach(cleanup)
const options = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
]
test('base/Button', () => {
  const save = vi.fn()
  render(
    <Kit.Button onClick={save} size="lg">
      Submit
    </Kit.Button>,
  )
  fireEvent.click(screen.getByText('Submit'))
  expect(save).toHaveBeenCalledTimes(1)
})
test('base/Icon', () => {
  expect(Object.keys(shapes)).toHaveLength(768)
  for (const name of Object.keys(shapes) as Kit.IconName[]) {
    const html = renderToString(<Kit.Icon name={name} label={name} contour="sharp" />)
    expect(html).toContain('aria-label="' + name + '"')
    expect(html).toMatch(/<(g|path|circle|rect|ellipse) /)
    expect(html).toContain('stroke-linecap="butt"')
  }
})
test('base/IconButton', () => {
  const click = vi.fn()
  render(<Kit.IconButton icon="close" aria-label="Close" onClick={click} />)
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(click).toHaveBeenCalledTimes(1)
})
test('base/ButtonGroup', () => {
  const change = vi.fn()
  render(<Kit.ButtonGroup label="Type" options={options} onChange={change} />)
  fireEvent.keyDown(screen.getByText('Alpha'), { key: 'ArrowRight' })
  expect(change).toHaveBeenCalledWith('b')
  expect(document.activeElement).toBe(screen.getByText('Beta'))
})
for (const key of ['Menu', 'SplitButton'] as const)
  test('base/' + key, () => {
    const Menu = Kit[key]
    const select = vi.fn()
    render(
      <Menu items={options} menuLabel="More" onSelect={select}>
        Save
      </Menu>,
    )
    expect(screen.queryByRole('menu')).toBeNull()
    fireEvent.keyDown(screen.getByRole('button', { name: key === 'Menu' ? 'Open menu' : 'More' }), {
      key: 'ArrowDown',
    })
    fireEvent.click(screen.getByRole('menuitem', { name: 'Beta' }))
    expect(select).toHaveBeenCalledWith('b')
  })
test('base/Link', () => {
  const click = vi.fn((e) => e.preventDefault())
  render(
    <Kit.Link href="/more" onClick={click}>
      More
    </Kit.Link>,
  )
  const link = screen.getByRole('link')
  expect(link.getAttribute('href')).toBe('/more')
  fireEvent.click(link)
  expect(click).toHaveBeenCalledTimes(1)
})
test('base/Chip', () => {
  render(<Kit.Chip>Pin</Kit.Chip>)
  fireEvent.click(screen.getByText('Pin'))
  expect(screen.getByText('Pin').getAttribute('aria-pressed')).toBe('true')
})
test('base/Tag', () => {
  const remove = vi.fn()
  render(<Kit.Tag onRemove={remove}>Note</Kit.Tag>)
  fireEvent.click(screen.getByRole('button', { name: 'Remove tag Note' }))
  expect(remove).toHaveBeenCalledTimes(1)
})
test('base/Badge', () => {
  render(
    <Kit.Badge count={10} max={5}>
      Cart
    </Kit.Badge>,
  )
  expect(screen.getByText('5+')).toBeTruthy()
})
test('base/Avatar', () => {
  const click = vi.fn()
  render(<Kit.Avatar name="Anna Doe" onClick={click} />)
  fireEvent.click(screen.getByText('AD'))
  expect(click).toHaveBeenCalledTimes(1)
})
test('base/Divider', () => {
  render(<Kit.Divider>or</Kit.Divider>)
  expect(screen.getByRole('separator').textContent).toBe('or')
})
test('base/Status', () => {
  render(<Kit.Status tone="warning">Careful</Kit.Status>)
  expect(screen.getByText('Careful').classList.contains('ns-status--warning')).toBe(true)
})
test('base/Spinner', () => {
  render(<Kit.Spinner label="Reading" />)
  expect(screen.getByRole('status').textContent).toBe('Reading')
})
test('base/Skeleton', () => {
  const { container } = render(<Kit.Skeleton lines={2} avatar={false} label="Waiting" />)
  expect(screen.getByRole('status', { name: 'Waiting' })).toBeTruthy()
  expect(container.querySelectorAll('span')).toHaveLength(2)
})
test('base/Progress', () => {
  render(<Kit.Progress label="Upload" max={4} value={1} />)
  expect(screen.getByRole('progressbar').getAttribute('value')).toBe('0.25')
  expect(screen.getByText('25%')).toBeTruthy()
})
test('base/Tooltip', () => {
  render(<Kit.Tooltip content="Message">Note</Kit.Tooltip>)
  fireEvent.mouseEnter(screen.getByText('Note'))
  expect(screen.getByRole('tooltip').textContent).toBe('Message')
})
test('base/Field', () => {
  render(<Kit.Field label="Text" error="Missing" />)
  expect(screen.getByLabelText('Text').getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id)
})
for (const key of [
  'Input',
  'Search',
  'TextArea',
  'DatePicker',
  'TimePicker',
  'ColorPicker',
  'Slider',
] as const)
  test('base/' + key, () => {
    const Field = Kit[key]
    const change = vi.fn()
    const value =
      (
        { DatePicker: '2026-04-04', TimePicker: '15:15', ColorPicker: '#112233', Slider: '27' } as Record<
          string,
          string
        >
      )[key] ?? 'Test'
    const { container } = render(<Field label="Text" onChange={change} />)
    const input = container.querySelector<HTMLInputElement>('input,textarea')!
    fireEvent.change(input, { target: { value } })
    expect(input.value).toBe(value)
    expect(change).toHaveBeenCalledTimes(1)
  })
test('base/Password', () => {
  render(<Kit.Password label="Secret" />)
  fireEvent.click(screen.getByLabelText('Show password'))
  expect(screen.getByLabelText('Secret').getAttribute('type')).toBe('text')
})
test('base/NumberInput', () => {
  render(<Kit.NumberInput label="Count" min={0} max={1} />)
  fireEvent.click(screen.getByLabelText('Increase'))
  expect((screen.getByLabelText('Count') as HTMLInputElement).value).toBe('1')
  expect(screen.getByLabelText('Increase').hasAttribute('disabled')).toBe(true)
})
test('base/Mask', () => {
  const change = vi.fn()
  render(<Kit.Mask label="WWN" onChange={change} />)
  fireEvent.change(screen.getByLabelText('WWN'), { target: { value: 'ffee' } })
  expect(change).toHaveBeenCalledWith('FF:EE')
})
for (const key of ['Checkbox', 'Radio', 'Switch'] as const)
  test('base/' + key, () => {
    const Field = Kit[key]
    const change = vi.fn()
    render(<Field label="Enable" onChange={change} />)
    const field = screen.getByLabelText('Enable') as HTMLInputElement
    fireEvent.click(field)
    expect(field.checked).toBe(true)
    expect(change).toHaveBeenCalledTimes(1)
  })
test('base/SelectOption', () => {
  const select = vi.fn()
  render(<Kit.SelectOption {...options[0]} onSelect={select} />)
  fireEvent.click(screen.getByRole('option'))
  expect(select).toHaveBeenCalledWith('a')
})
test('base/OptionList', () => {
  render(<Kit.OptionList options={options} label="Select" onSelect={vi.fn()} />)
  fireEvent.keyDown(screen.getByRole('option', { name: /Alpha/ }), { key: 'End' })
  expect(document.activeElement?.textContent).toContain('Beta')
})
for (const key of ['Select', 'MultiSelect'] as const)
  test('base/' + key, () => {
    const Select = Kit[key]
    const change = vi.fn()
    render(<Select label="Kind" options={options} onChange={change} />)
    fireEvent.keyDown(screen.getByRole('button', { name: /Kind/ }), { key: 'ArrowDown' })
    fireEvent.change(screen.getByLabelText('Filter options'), { target: { value: 'bet' } })
    expect(screen.getAllByRole('option')).toHaveLength(1)
    fireEvent.click(screen.getByText('Beta'))
    expect(change.mock.calls).toEqual([[key === 'MultiSelect' ? ['b'] : 'b']])
  })
test('base/RangePicker', () => {
  const change = vi.fn()
  render(<Kit.RangePicker start="2026-12-01" onChange={change} />)
  fireEvent.change(screen.getByLabelText('End date'), { target: { value: '2026-01-01' } })
  expect(change).toHaveBeenCalledWith('2026-12-01', '2026-01-01')
  expect(screen.getByRole('status').textContent).toBe('End date precedes start date')
})
test('base/FileUpload', () => {
  render(<Kit.FileUpload label="File" />)
  fireEvent.change(screen.getByLabelText('File'), { target: { files: [new File(['A'], 'readme.txt')] } })
  expect(screen.getByText('readme.txt')).toBeTruthy()
})
test('base/Validation', () => {
  render(
    <Kit.Validation label="Code" validate={(text) => (text.length === 3 ? undefined : 'Enter 3 digits')} />,
  )
  expect(screen.getByRole('alert')).toBeTruthy()
  fireEvent.change(screen.getByLabelText('Code'), { target: { value: '123' } })
  expect(screen.queryByRole('alert')).toBeNull()
})
test('Nested locale providers inherit messages and interpolate parameters', () => {
  function View() {
    const { locale, translate } = Kit.useLocale()
    return (
      <span>
        {locale} {translate('Value {n}', { n: 0 })}
      </span>
    )
  }
  render(
    <Kit.LocaleProvider locale="en" messages={{ 'Value {n}': 'Wert {n}' }}>
      <Kit.LocaleProvider locale="de">
        <View />
      </Kit.LocaleProvider>
    </Kit.LocaleProvider>,
  )
  expect(screen.getByText('de Wert 0')).toBeTruthy()
})

test('Button arrows skip disabled choices without dispatching a click', () => {
  const onChange = vi.fn()
  const onClick = vi.fn()
  render(
    <div onClick={onClick}>
      <Kit.ButtonGroup
        options={[options[0], { label: 'Blocked', value: 'c', disabled: true }, options[1]]}
        value="a"
        label="Kind"
        onChange={onChange}
      />
    </div>,
  )
  const first = screen.getByRole('button', { name: 'Alpha' })
  const last = screen.getByRole('button', { name: 'Beta' })
  fireEvent.keyDown(first, { key: 'ArrowRight' })
  expect(document.activeElement).toBe(last)
  expect(onChange.mock.calls).toEqual([['b']])
  expect(first.getAttribute('aria-pressed')).toBe('true')
  expect(onClick).not.toHaveBeenCalled()
})

test('Menu moves within its own items and returns focus on escape', () => {
  const select = vi.fn()
  render(
    <>
      <Kit.Menu items={[...options, { label: 'Blocked', value: 'c', disabled: true }]} onSelect={select} />
      <Kit.Menu items={options} onSelect={select} trigger={{ 'aria-label': 'Other' }} />
    </>,
  )
  const trigger = screen.getByRole('button', { name: 'Open menu' })
  fireEvent.keyDown(trigger, { key: 'ArrowUp' })
  const first = screen.getByRole('menuitem', { name: 'Alpha' })
  const last = screen.getByRole('menuitem', { name: 'Beta' })
  expect(document.activeElement).toBe(last)
  fireEvent.keyDown(last, { key: 'ArrowDown' })
  expect(document.activeElement).toBe(first)
  fireEvent.keyDown(first, { key: 'Escape' })
  expect(document.activeElement).toBe(trigger)
  expect(screen.queryByRole('menu')).toBeNull()
  expect(select).not.toHaveBeenCalled()
})

test('Mask restores the caret and respects a rejected controlled edit', () => {
  const change = vi.fn()
  const view = render(<Kit.Mask defaultValue="aa" onChange={change} label="Address" />)
  const field = screen.getByLabelText('Address') as HTMLInputElement
  fireEvent.change(field, { target: { value: 'ffeecc', selectionStart: 4 } })
  expect(field.value).toBe('FF:EE:CC')
  expect(field.selectionStart).toBe(5)
  view.rerender(<Kit.Mask value="1234" onChange={change} label="Address" />)
  fireEvent.change(field, { target: { value: 'abcd' } })
  expect(field.value).toBe('12:34')
  expect(change).toHaveBeenLastCalledWith('AB:CD')
})

test('Repeated file selection keeps keyboard focus and the accumulated files', () => {
  const file = new File(['a'], 'file.txt')
  const change = vi.fn()
  render(<Kit.FileDropzone label="Add" onChange={change} />)
  for (let i = 0; i < 2; i++) {
    const input = screen.getByLabelText('Add')
    input.focus()
    fireEvent.change(input, { target: { files: [file] } })
    expect(document.activeElement).toBe(screen.getByLabelText('Add'))
  }
  expect(change).toHaveBeenLastCalledWith([file, file])
})
