import { cloneElement, type ReactElement } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, act } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { cases, notify } from './cases'
import { TimeSeries } from '../src'
afterEach(() => {
  cleanup()
  notify.mockClear()
})

for (const [testId, implementation, view] of cases)
  test(testId, async () => {
    expect(view.type.name).toBe(implementation)
    const change = vi.fn()
    const element = cloneElement(view as ReactElement<{ onChange?: () => void }>, { onChange: change })
    const html = renderToString(element)
    expect(html).not.toMatch(/NaN|Infinity|undefined/)
    const { container } = render(element)
    const text = () => container.textContent ?? ''
    const click = (label: string) => fireEvent.click(screen.getAllByText(label)[0])
    const input = (key: string, value: string) =>
      fireEvent.change(screen.getByLabelText(key), { target: { value } })
    const first = (selector: string) => container.querySelector<HTMLElement>(selector)!
    const press = () => fireEvent.click(first('button:enabled'))
    const check = () => fireEvent.click(first('input[type=checkbox]'))
    const once = () => expect(change).toHaveBeenCalledTimes(1)
    if (
      testId.startsWith('charts/') ||
      ['TimeSeries', 'Thresholds', 'FunnelChart', 'RangeBars'].includes(implementation)
    ) {
      expect(screen.getByRole('img').getAttribute('aria-label')).toBeTruthy()
      if (implementation === 'Hexbin') expect(container.querySelectorAll('polygon').length).toBeGreaterThan(1)
      expect(first('table tbody tr').textContent).toMatch(/\d/)
      const before = first('figure output').textContent
      click('Next')
      expect(change).toHaveBeenCalledWith(1)
      expect(first('figure output').textContent).not.toEqual(before)
      return
    }
    switch (implementation) {
      case 'SingleChoice':
      case 'MultiSelect':
        expect(screen.getByRole('button', { name: /Project/ }).getAttribute('aria-expanded')).toBe('false')
        fireEvent.click(first('button'))
        fireEvent.click(first('[role=option]'))
        once()
        break
      case 'FilterCondition':
        fireEvent.click(first('button'))
        fireEvent.click(first('[role=option]'))
        input('Value', '42')
        expect(change.mock.calls.at(-1)?.[0].value).toBe('42')
        break
      case 'Segments':
      case 'Steps':
      case 'Tiles':
      case 'TreeNavigation':
      case 'Sidebar':
      case 'Tabs':
      case 'AppShell':
      case 'Commands':
      case 'FilterList':
        click('Second')
        once()
        expect(change.mock.calls[0][0]).toMatch(/Second|b/)
        break
      case 'Breadcrumbs':
        click('First')
        expect(change).toHaveBeenCalledWith('a')
        break
      case 'VisuallyHidden':
        expect(first('.ns-visually-hidden').textContent).toBe('Additional context')
        expect(first('button')).toBeNull()
        break
      case 'FocusRing':
        first('button').focus()
        expect(first('.ns-focus-ring').contains(document.activeElement)).toBe(true)
        break
      case 'SkipLink':
        expect(screen.getByRole('link', { name: 'Skip to content' }).getAttribute('href')).toBe('#content')
        break
      case 'IconLabel':
        expect(text()).toContain('Project')
        expect(first('svg').getAttribute('aria-hidden')).toBe('true')
        break
      case 'PresenceDot':
        expect(screen.getByRole('status').textContent).toContain('away')
        break
      case 'NotificationDot':
        expect(screen.getByRole('status').textContent).toContain('12')
        break
      case 'TextButton':
      case 'FloatingAction':
        press()
        expect(notify).toHaveBeenCalledTimes(1)
        expect(first('button').hasAttribute('aria-pressed')).toBe(false)
        break
      case 'ContextMenu': {
        const trigger = first('button')
        fireEvent.contextMenu(trigger)
        await act(async () => {})
        const menu = screen.getAllByRole('menuitem')
        expect(document.activeElement).toBe(menu[0])
        fireEvent.keyDown(menu[0], { key: 'ArrowDown' })
        expect(document.activeElement).toBe(menu[1])
        fireEvent.keyDown(menu[1], { key: 'Escape' })
        expect(document.activeElement).toBe(trigger)
        expect(screen.queryByRole('menu')).toBeNull()
        fireEvent.keyDown(trigger, { key: 'F10', shiftKey: true })
        await act(async () => {})
        click('Second')
        expect(notify).toHaveBeenCalledWith('b')
        expect(document.activeElement).toBe(trigger)
        break
      }
      case 'UploadProgress':
        expect(first('progress').getAttribute('value')).toBe('0.25')
        click('Cancel')
        click('Retry')
        expect(notify.mock.calls).toEqual([['a'], ['b']])
        break
      case 'Toggle':
        press()
        expect(first('button').getAttribute('aria-pressed')).toBe('true')
        once()
        break
      case 'Confirm':
        press()
        click('Confirm')
        expect(change).toHaveBeenCalledWith(true)
        click('Undo')
        expect(change).toHaveBeenLastCalledWith(false)
        break
      case 'Run':
        press()
        expect(notify).toHaveBeenCalledTimes(1)
        await screen.findByText('Done')
        break
      case 'Copy': {
        const copy = vi.fn().mockResolvedValue(undefined)
        Object.defineProperty(navigator, 'clipboard', { value: { writeText: copy }, configurable: true })
        press()
        await screen.findByText('Done')
        expect(copy).toHaveBeenCalledWith('notes')
        break
      }
      case 'ToggleList':
      case 'CheckGroup':
        check()
        expect(change.mock.calls[0][0]).toContain('First')
        break
      case 'Avatars':
        press()
        expect(change).toHaveBeenCalledWith('First')
        break
      case 'Badge':
        expect(first('b').textContent).toBe('3')
        break
      case 'Tokens':
        press()
        expect(change).toHaveBeenCalledWith(['Second'])
        break
      case 'Keys':
        expect(first('kbd').textContent).toBe('Ctrl')
        break
      case 'Swatches':
      case 'Gradient':
        click('#440099')
        expect(change).toHaveBeenCalledWith('#440099')
        break
      case 'Icons':
        fireEvent.click(screen.getByRole('button', { name: 'close' }))
        expect(change).toHaveBeenCalledWith('close')
        break
      case 'Quote':
      case 'Aspect':
        press()
        expect(first('button').getAttribute('aria-expanded')).toBe('true')
        break
      case 'Divider':
        expect(screen.getByRole('separator').textContent).toBe('Project')
        break
      case 'Reorder':
        press()
        expect(change).toHaveBeenCalledWith(['Second', 'First'])
        break
      case 'Range':
      case 'Interval':
      case 'Sample':
      case 'ResizablePane':
        fireEvent.change(first('input[type=range]'), { target: { value: '34' } })
        once()
        expect(text()).toContain('34')
        break
      case 'Measure':
        fireEvent.click(screen.getByLabelText('Increase'))
        once()
        break
      case 'CalendarDay':
        input('Project', '2026-04-04')
        expect(change).toHaveBeenCalledWith('2026-04-04')
        break
      case 'Digits':
      case 'PinPad':
        input('Project', '1x2')
        expect(change).toHaveBeenCalledWith('12')
        break
      case 'Email':
      case 'Url':
      case 'Phone':
      case 'AddressIP':
      case 'PasswordStrength':
      case 'TextEntry':
        input('Project', 'q')
        expect(change).toHaveBeenCalledWith('q')
        click('Clear')
        expect(change).toHaveBeenLastCalledWith('')
        break
      case 'Score':
      case 'NpsScale':
        click('3')
        expect(change).toHaveBeenCalledWith(3)
        break
      case 'Suggestion':
        input('Project', '@Fir')
        click('First')
        expect(change).toHaveBeenLastCalledWith('@First ')
        break
      case 'FileDrop': {
        const file = new File(['abc'], 'abc.txt')
        fireEvent.drop(first('section'), { dataTransfer: { files: [file] } })
        expect(change).toHaveBeenCalledWith([file])
        break
      }
      case 'Signature':
        fireEvent.change(first('input'), { target: { value: 'South' } })
        click('Sign')
        expect(first('text').textContent).toBe('South')
        once()
        break
      case 'Markdown':
        input('Project', '# Notes')
        expect(first('h2').textContent).toBe('Notes')
        once()
        break
      case 'Repeater':
        click('Add')
        expect(change).toHaveBeenCalledWith(['North', ''])
        break
      case 'Pagination':
        click('Next')
        expect(change).toHaveBeenCalledWith(2)
        break
      case 'Feed':
        press()
        expect(text()).toContain('Second')
        once()
        break
      case 'Notice':
        click('Dismiss')
        expect(text()).not.toContain('Project')
        once()
        break
      case 'Skeleton':
        expect(screen.getByRole('status').getAttribute('aria-label')).toBe('Project')
        break
      case 'ProgressRing':
        expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('25')
        expect(text()).toContain('25%')
        break
      case 'IndeterminateProgress':
        expect(screen.getByRole('progressbar').hasAttribute('value')).toBe(false)
        break
      case 'Meter':
        expect(first('progress').getAttribute('value')).toMatch(/0\.25|0\.42/)
        break
      case 'Comparison':
        press()
        expect(first('del')).toBeNull()
        expect(text()).toContain('Final')
        once()
        break
      case 'Totals':
        click('South')
        expect(change).toHaveBeenCalledWith('South')
        break
      case 'Hotkey':
        fireEvent.keyDown(first('input'), { key: 's', ctrlKey: true })
        expect(change).toHaveBeenCalledWith('Ctrl+s')
        break
      case 'TopBar':
        expect(first('header').textContent).toMatch(/Project(Details|Contents)/)
        break
      case 'Popover':
        expect(first('[popover]').textContent).toBe('Details')
        expect(first('button').getAttribute('popovertarget')).toBe(first('[popover]').id)
        break
      case 'Modal':
      case 'CommandPalette':
      case 'Drawer': {
        const dialog = first('dialog') as HTMLDialogElement
        dialog.showModal = () => {
          dialog.open = true
        }
        dialog.close = () => {
          dialog.open = false
        }
        press()
        expect(dialog.open).toBe(true)
        click('Close')
        expect(dialog.open).toBe(false)
        break
      }
      case 'DeviceInfo':
        expect(text()).toContain('North')
        expect(first('progress').getAttribute('value')).toBe('0.25')
        break
      case 'ObjectExplorer': {
        click('New volume')
        input('Volume name', 'data')
        expect(first('button:disabled').textContent).toBe('Create')
        input('Volume name', 'Αρχείο')
        input('Size (TiB)', '61')
        expect(first('button:disabled').textContent).toBe('Create')
        input('Size (TiB)', '60')
        click('Create')
        expect(text()).toContain('Αρχείο')
        expect(change.mock.calls[0][0][0].volumes[1]).toEqual({ name: 'Αρχείο', size: 60 })
        fireEvent.click(screen.getByRole('button', { name: 'South' }), { shiftKey: true })
        expect(container.querySelectorAll('input:checked')).toHaveLength(2)
        click('Compare')
        expect(container.querySelectorAll('tbody tr')).toHaveLength(2)
        click('South')
        expect(notify).toHaveBeenCalledWith('s')
        expect(screen.getByRole('button', { name: 'New volume' }).hasAttribute('disabled')).toBe(true)
        once()
        break
      }
      case 'EquipmentMap': {
        fireEvent.keyDown(screen.getByRole('button', { name: /North/ }), { key: 'ArrowRight' })
        expect(document.activeElement?.textContent).toContain('South')
        expect(notify).toHaveBeenCalledWith('s')
        click('Locate')
        click('Path B')
        expect(change.mock.calls[1][0][1]).toMatchObject({ id: 's', located: true, pathB: false })
        input('View', 'Thermal')
        expect(text()).toContain('40')
        input('Filter', 'Located')
        expect(text()).not.toContain('North')
        click('Locate')
        expect(text()).toContain('No devices')
        break
      }
      case 'Enclosure':
        fireEvent.click(screen.getByRole('button', { name: /South/ }))
        expect(change).toHaveBeenCalledWith('s')
        break
      case 'Topology':
        check()
        expect(change).toHaveBeenCalledWith(['a'])
        expect(text()).toContain('Offline')
        break
      case 'Health':
        expect(text()).toContain('Backup')
        expect(first('summary').textContent).toContain('(1)')
        break
      case 'RAID':
        click('RAID 6')
        expect(text()).toContain('4 TB')
        once()
        break
      case 'Replication':
        press()
        expect(text()).toContain('Pause')
        once()
        break
      case 'Rebuild':
        click('Continue')
        expect(notify).toHaveBeenCalledWith('rebuild')
        break
      case 'PanelEditor':
        input('Title', 'Other')
        click('Save')
        expect(change.mock.calls[0][0].title).toBe('Other')
        click('Undo')
        expect(first('strong').textContent).toBe('Project')
        break
      case 'DashboardStudio': {
        click('Edit')
        input('Title', 'Discarded')
        click('Cancel')
        expect(change).not.toHaveBeenCalled()
        click('Edit')
        input('Title', 'Warehouse')
        click('Save')
        click('Wide')
        click('Tall')
        click('Hide')
        expect(text()).not.toContain('p · 60')
        click('Show')
        click('Move down')
        expect(first('article').textContent).toContain('South')
        fireEvent.keyDown(first('article'), { key: 'z', ctrlKey: true })
        expect(first('article').textContent).toContain('Warehouse')
        click('Redo')
        input('Period', '15')
        click('Export')
        const layout = JSON.parse((notify.mock.calls[0][0] as { content: string }).content)
        expect(layout.minutes).toBe(15)
        expect(layout.panels[1]).toMatchObject({
          id: 'p',
          title: 'Warehouse',
          wide: true,
          tall: true,
          hidden: false,
        })
        expect(change).toHaveBeenLastCalledWith(layout)
        break
      }
      case 'WorkspaceStudio': {
        input('Theme', 'graphite')
        click('Cancel')
        expect(change).not.toHaveBeenCalled()
        expect(first('[data-theme]').getAttribute('data-theme')).toBe('light')
        input('Theme', 'paper')
        input('Shortcut', 'Ctrl+M')
        click('Save')
        once()
        expect(change.mock.calls[0][0][0]).toMatchObject({ theme: 'paper', keys: 'Ctrl+M' })
        click('Undo')
        expect(first('[data-theme]').getAttribute('data-theme')).toBe('light')
        click('Redo')
        click('Export')
        const data = (notify.mock.calls[0][0] as { content: string }).content
        expect(JSON.parse(data)[0].theme).toBe('paper')
        const file = screen.getByLabelText('Import')
        fireEvent.change(file, { target: { files: [{ text: async () => '[{}]' }] } })
        expect((await screen.findByRole('alert')).textContent).toContain('Invalid')
        expect(screen.getByLabelText('Import')).not.toBe(file)
        fireEvent.change(screen.getByLabelText('Import'), {
          target: { files: [{ text: async () => data.replace('North', 'West') }] },
        })
        await screen.findByRole('button', { name: 'West' })
        click('Save')
        expect(change.mock.calls[3][0][0].name).toBe('West')
        break
      }
      case 'DashboardGrid':
        press()
        expect(change).toHaveBeenCalledWith(['q', 'p'])
        click('Undo')
        expect(first('article').textContent).toContain('North')
        break
      case 'PreferencesIO':
        click('Export')
        expect(JSON.parse((notify.mock.calls[0][0] as { content: string }).content).title).toBe('Project')
        break
      case 'Terminal':
        input('Project', 'list')
        click('Run')
        await screen.findByText(/Result list/)
        break
      case 'SharedCursor':
        click('Next')
        expect(change).toHaveBeenCalledWith(1)
        break
      case 'WindowFrame':
        press()
        expect(first('[hidden]').textContent).toBe('Contents')
        break
      case 'DataGrid':
        check()
        expect(change.mock.calls[0][0].selectedIds).toEqual(['a'])
        break
      case 'PropertyGrid':
        expect(first('dd').textContent).toBe('Paper')
        break
      case 'ArticleCard':
      case 'FeatureGrid':
        click('North')
        expect(notify).toHaveBeenCalledWith('a')
        break
      case 'ActivityFeed':
        expect(first('time').getAttribute('datetime')).toContain('2025-03')
        expect(text()).toContain('Accepted')
        break
      case 'ReviewThread':
        input('Project', 'Update')
        click('Post')
        expect(notify).toHaveBeenCalledWith('Update')
        break
      case 'MediaCarousel':
        click('Next')
        expect(text()).toContain('Parts')
        once()
        break
      case 'FaqList':
        pressDetails()
        break
      case 'ProductCard':
        press()
        expect(notify.mock.calls[0][0]).toMatchObject({ name: 'Paper' })
        break
      case 'ProductPrice':
        expect(text()).toContain('$25.00')
        break
      case 'MiniCart':
        fireEvent.click(first('summary'))
        expect(first('details').hasAttribute('open')).toBe(true)
        click('Checkout')
        expect(notify).toHaveBeenCalledWith([{ id: 'p', name: 'Paper', price: 12, quantity: 2 }])
        break
      case 'OrderSummary':
        expect(text()).toContain('$24.00')
        expect(text()).toContain('Paper')
        break
      case 'PromoCode':
        input('Promo code', 'SAVE')
        click('Apply')
        expect(change).toHaveBeenCalledWith('SAVE')
        break
      case 'LeadForm':
      case 'LaunchPage':
        input('Email', 'contact@example.org')
        check()
        fireEvent.submit(first('form'))
        await screen.findByText('Sent')
        expect(notify.mock.calls[0][0]).toBe('contact@example.org')
        break
      case 'RoomCard':
        check()
        expect(change.mock.calls[0][0].light).toBe(true)
        break
      case 'SmartHome':
        check()
        expect(change.mock.calls[0][0][0].light).toBe(true)
        click('Undo')
        expect(change.mock.calls[1][0][0].light).toBe(false)
        break
      case 'Storefront':
        click('Add Paper')
        expect(text()).toContain('$10.00')
        once()
        break
      case 'KnowledgeSite':
        click('Bookmark')
        expect(change).toHaveBeenCalledWith(['a'])
        break
      case 'DesktopShell':
        press()
        expect(text()).toContain('Today')
        once()
        break
      case 'SalesDesk':
        click('Sent')
        click('Save')
        expect(change.mock.calls[0][0][0].stage).toBe('Sent')
        break
      case 'WarehouseMap':
        click('Pick')
        expect(change.mock.calls[0][0][0].quantity).toBe(1)
        break
      case 'ServiceBoard':
        click('Closed')
        expect(change.mock.calls[0][0][0].stage).toBe('Closed')
        break
      case 'AccessMatrix':
        press()
        click('Apply')
        expect(change.mock.calls[0][0][0].rule).toBe('allow')
        break
      case 'ResourcePlanner':
        click('Book')
        expect(text()).toContain('Already booked')
        click('Undo')
        expect(text()).not.toContain('Already booked')
        break
      case 'DocumentReview':
        check()
        expect(change.mock.calls[0][0][0].approved).toBe(true)
        break
      case 'PipelineMonitor':
        await act(async () => {
          click('Run')
        })
        expect(notify.mock.calls[0][0]).toBe('Build')
        expect(text()).toContain('Done')
        break
      case 'AlertConsole':
        click('Acknowledge')
        click('Close')
        expect(change.mock.calls[1][0][0].closed).toBe(true)
        break
      default:
        throw Error('Missing contract for ' + testId)
    }
    function pressDetails() {
      fireEvent.click(first('summary'))
      expect(first('details').hasAttribute('open')).toBe(true)
      expect(text()).toContain('Materials')
    }
  })

test('chart boundaries', () => {
  const { rerender } = render(<TimeSeries label="Load" series={{ read: [0], write: [0] }} />)
  expect(screen.getByRole('status').textContent).toContain('Read 0')
  rerender(<TimeSeries label="Load" series={{ read: [NaN], write: [1] }} />)
  expect(screen.getByRole('alert')).toBeTruthy()
  rerender(<TimeSeries label="Load" series={{ read: [], write: [] }} />)
  expect(screen.getByText('No data')).toBeTruthy()
})
