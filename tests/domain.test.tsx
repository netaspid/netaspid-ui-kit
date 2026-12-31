import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { type ComponentType } from 'react'
import * as Kit from '../src'
import { domain } from './domain'
import { workflow } from './workflow'

afterEach(cleanup)
const rows = [
  { id: 'zero', name: 'Alpha', stage: 'Open', amount: 14, relatedId: 'one', measurements: [0, 14] },
  {
    id: 'one',
    name: 'Beta',
    stage: 'Open',
    amount: 0,
    measurements: [0, 7],
    forecast: [2, 4],
    relatedId: 'zero',
    events: [{ time: '2025-01-01T10:00:00Z', label: 'Recorded' }],
  },
]
function subject(code: string, type: Kit.DomainProfile['type']): Kit.DomainProfile {
  return {
    code,
    type,
    name: code + ' lab',
    records: rows,
    stages: ['Open', 'Closed'],
    measure: 'Load',
    unit: 'W',
    verb: 'Apply',
    owners: ['Ann', 'Den'],
    slots: ['09:00', '12:00'],
  }
}
for (const [name, fn, code, type] of domain)
  test('domain/' + name, () => {
    const Profile = Kit[name] as ComponentType<{
      profile: Kit.DomainProfile
      onChange: () => void
      onNavigate: () => void
      onExport: () => void
      options: string[]
    }>
    const profile = subject(code, type)
    expect(Profile.name).toBe(fn)
    const change = vi.fn()
    const navigate = vi.fn()
    const save = vi.fn()
    const view = (
      <Profile
        profile={profile}
        onExport={save}
        onChange={change}
        onNavigate={navigate}
        options={['First', 'Second']}
      />
    )
    expect(renderToString(view)).toContain(profile.name)
    const tree = render(view)
    const buttons = tree.container.querySelectorAll('button[aria-pressed]')
    expect(buttons[1].textContent).toBe('Beta')
    fireEvent.click(buttons[1])
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true')
    expect(change).toHaveBeenCalledTimes(1)
    expect(change.mock.calls[0][0].activeId).toBe('one')
    const content = tree.container.querySelector('.ns-stack')!
    const elements = (selector: string) => Array.from(content.querySelectorAll<HTMLElement>(selector))
    const action = (selector: string, index = 0) => fireEvent.click(elements(selector)[index])
    const typeValue = (selector: string, value: string) =>
      fireEvent.change(elements(selector)[0], { target: { value } })
    const expectDetail = (detail: unknown) => {
      expect(change).toHaveBeenCalledTimes(2)
      expect(change).toHaveBeenLastCalledWith({ activeId: 'one', detail })
    }
    switch (fn) {
      case 'Identity':
        action('button', 1)
        expect(change.mock.calls[1][0].activeId).toBe('zero')
        break
      case 'Lookup':
        typeValue('input', 'Alp')
        expectDetail('Alp')
        expect(content.textContent).toContain('Alpha')
        break
      case 'StageFacet':
        action('button', 1)
        expectDetail('Closed')
        break
      case 'Owner':
      case 'Transfer':
        action('button', 1)
        expectDetail('Den')
        break
      case 'StatusAction':
      case 'Changes':
      case 'Rank':
      case 'DiffViewer':
      case 'ConfirmButton':
        action('button')
        expectDetail(true)
        break
      case 'Metric':
      case 'Signal':
        action('button', 1)
        expectDetail(1)
        expect(content.textContent).toContain('7 W')
        break
      case 'ValueField':
      case 'Threshold':
      case 'QuantityStepper':
      case 'LatencyProbe':
        action('button[aria-label="Increase"]')
        expectDetail(1)
        break
      case 'Rule':
        action('input[type=checkbox]')
        expectDetail({ limit: 0, maximum: true })
        break
      case 'Batch':
      case 'SelectionTotal':
      case 'Checklist':
        action('input')
        expectDetail(['zero'])
        break
      case 'Pair':
        action('button')
        expectDetail('zero')
        break
      case 'Projection':
        action('button[aria-label="Increase"]')
        expectDetail(2)
        break
      case 'Booking':
        action('button')
        expectDetail('09:00')
        break
      case 'StageMap':
        action('button', 3)
        expectDetail('Closed')
        break
      case 'Report':
        action('button', 1)
        expectDetail('stages')
        action('button', 3)
        expect(JSON.parse(save.mock.calls[0][0].content)).toEqual(
          rows.map(({ id, name, stage }) => ({ id, name, stage })),
        )
        break
      case 'TimeSlots':
      case 'ResourceTimeline':
      case 'RoomSelector':
      case 'RouteTrace':
      case 'RouteStops':
      case 'SlotMatrix':
      case 'PriorityPicker':
      case 'FormStepper':
      case 'ChoiceCards':
      case 'AnomalyMap':
      case 'Topology':
        action('button', 1)
        expectDetail('Second')
        break
      case 'WeekdayPicker':
      case 'RichTextToolbar':
      case 'ToggleGroup':
        action('input')
        expectDetail(['First'])
        break
      case 'TriStateCheckbox':
        action('input')
        expectDetail(['First', 'Second'])
        break
      case 'CalendarGrid':
        typeValue('input', '2025-01-02')
        expectDetail('2025-01-02')
        break
      case 'OrderQueue':
        action('button:enabled')
        expectDetail(['Second', 'First'])
        break
      case 'Team':
        action('button[aria-haspopup=listbox]')
        action('[role=option]', 1)
        expectDetail('Second')
        break
      case 'Mentions':
        typeValue('input', '@Fi')
        expectDetail('@Fi')
        action('button')
        expect(change.mock.calls[2][0].detail).toBe('@First ')
        break
      case 'PercentInput':
      case 'Limit':
        typeValue('input[type=range]', '25')
        expectDetail(25)
        break
      case 'RangeSlider':
        typeValue('input', '25')
        expectDetail([25, 100])
        break
      case 'CapacitySegments':
        expect(elements('progress')).toHaveLength(2)
        expect(elements('progress')[0].getAttribute('value')).toBe('1')
        break
      case 'Share':
        expect(elements('progress')[0].getAttribute('value')).toBe('0')
        break
      case 'Relation':
        action('button')
        expect(change.mock.calls[1][0].activeId).toBe('zero')
        break
      case 'Journal':
        expect(content.textContent).toContain('Recorded')
        expect(elements('time')[0].getAttribute('datetime')).toBe('2025-01-01T10:00:00Z')
        break
      default:
        throw Error('Missing scenario ' + fn)
    }
    const link = tree.queryByText('Scenario')
    if (link) {
      fireEvent.click(link)
      expect(navigate).toHaveBeenCalledWith(code + 'Scene')
    }
  })
for (const [name, fn, code, type] of workflow)
  test('domain/' + name, () => {
    const Scene = Kit[name]
    const change = vi.fn()
    expect(Scene.name).toBe(fn)
    const data = {
      profile: subject(code, type),
      checks: ['Reviewed'],
      capacity: 32,
      threshold: 3,
      onChange: change,
    }
    render(<Scene {...data} />)
    if (type === 'review') fireEvent.click(screen.getByLabelText('Reviewed'))
    if (type === 'slots') fireEvent.click(screen.getByText('09:00'))
    fireEvent.click(screen.getByText(/^Apply/))
    expect(change).toHaveBeenCalledTimes(1)
    expect(change.mock.calls[0][0].records[0].stage).toBe('Closed')
    fireEvent.click(screen.getByText('Undo'))
    expect(change.mock.calls[1][0].records).toEqual(rows)
    fireEvent.click(screen.getByText('Redo'))
    expect(change.mock.calls[2][0]).toEqual(change.mock.calls[0][0])
  })

test('AccountReport exports the supplied records without fabricated data', () => {
  const save = vi.fn()
  render(<Kit.AccountReport profile={subject('Account', 'quota')} onExport={save} />)
  fireEvent.click(screen.getByText('Save JSON'))
  expect(JSON.parse(save.mock.calls[0][0].content)).toEqual(rows)
})
test('RobotAnomalyMap selects a nested event independently of navigation', () => {
  const navigate = vi.fn()
  const change = vi.fn()
  render(
    <Kit.RobotAnomalyMap
      profile={subject('Robot', 'watch')}
      options={['Power loss', 'Weather']}
      onNavigate={navigate}
      onChange={change}
    />,
  )
  fireEvent.click(screen.getByText('Weather'))
  expect(change).toHaveBeenCalledWith({ activeId: 'zero', detail: 'Weather' })
  fireEvent.click(screen.getByText('Scenario'))
  expect(navigate).toHaveBeenCalledWith('RobotScene')
  expect(change).toHaveBeenCalledTimes(1)
})
