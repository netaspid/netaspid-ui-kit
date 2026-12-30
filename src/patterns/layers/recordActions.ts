import type { Runtime } from '../runtime'
import type { Child, Row, GridState, UiEvent } from '../model'
import { esc, icon, pick } from './surface'

export function createRecordActions(runtime: Runtime) {
  const { drawAll, range, msg, linkTo, q, scope, groups, notify, saveAs, listen, root } = runtime.surface
  const virtualRows = (s: GridState, start: number) =>
    drawAll(
      range(9).filter((i) => i + start < (s.rows.length)),
      (i) => {
        const r = s.rows[(i + start) % s.rows.length]
        return runtime.recordViews.splitRow(runtime.primitives.mutedText('#' + (i + start + 1)), esc(r.name), runtime.recordViews.recordStatus(s, r), runtime.recordModel.formatAmount(r.amount))
      },
    )
  const renderRecords = (s: GridState, n: string, big: boolean): string =>
    `<div class="rec3" data-rec3="${n}" data-big3="${+big}">${runtime.recordViews.renderCollection(s, n, big)}</div>`
  let currentPage = 'DataGrid'
  function renderWorkspace() {
    const s = runtime.recordModel.getGridState(currentPage),
      rows = runtime.recordModel.filterAndSort(s, currentPage),
      all = rows,
      fin = all.filter((r) => r.stage === 3).length
    return `<section class="desk3">${runtime.recordViews.splitRow(
      runtime.primitives.inlineGroup(
        runtime.primitives.marker('', s.src, ['layers', 'truck', 'article', 'book'][s.src]),
        '<strong>' + runtime.picker.dataSources[s.src][0] + '</strong>',
        runtime.primitives.mutedText(' | ' + rows.length),
      ),
      runtime.primitives.inlineGroup(
        runtime.picker.pickerField(
          'source',
          runtime.picker.dataSources.map((a) => a[0]),
          s.src,
          'grid',
          msg("Source"),
          [msg("Design and development"), msg("Logistics"), msg("Harmonization B2B"), msg("Education")],
        ),
        runtime.primitives.iconAction('reset', 'refresh', msg("Return the original data")),
        `<a class="bt3" href="${linkTo('item-' + currentPage)}">${icon('expand')}${msg("Open")}</a>`,
      ),
    )}<div class="stat3">${drawAll(
      [
        [runtime.recordViews.columnNames(s)[3], runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(rows)), 0],
        [msg("At work"), all.length - fin, 2],
        [msg("Completed"), fin, 1],
      ],
      ([label, value, i], k) =>
        `<div>${runtime.primitives.stack(runtime.primitives.mutedText(label), '<strong>' + value + '</strong>')}${runtime.primitives.miniChart(
          range(Math.max(2, all.length)).map((j) => {
            const x = all.slice(0, j + 1)
            return k ? x.filter((r) => (k === 2 ? r.stage === 3 : r.stage !== 3)).length : runtime.recordModel.totalAmount(x)
          }),
          Number(i),
          k === 0 ? 'line' : 'bar',
        )}</div>`,
    )}</div>
 ${runtime.recordViews.tabList('gridPage', [msg("Register"), msg("Filters"), msg("Columns"), msg("Hierarchy"), msg("Editorial"), msg("Selection"), msg("Inspector"), msg("Consolidated"), msg("Board")], ['DataGrid', 'FilterBuilder', 'ColumnChooser', 'TreeGrid', 'InlineEdit', 'BulkActions', 'Details', 'PivotGrid', 'RecordBoard'].indexOf(currentPage))}
 ${(s.rule.length || s.query) && s.panel !== 'filter' ? runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.statusPill(`${msg("Results")} | ` + rows.length + ` ${msg("from")} ` + s.rows.length), ...s.rule.map((r) => runtime.primitives.mutedText([runtime.picker.dataSources[s.src][1], msg("Readiness"), msg("Deadline")][r.key] + ' ' + runtime.picker.operatorSymbols[runtime.picker.comparisons[r.op]] + ' ' + r.num + ' ' + runtime.recordViews.units[r.key]))), runtime.primitives.actionButton('unfilter', msg("Remove the selection"), 'close', 'bare3')) : ''}<div id="primaryRec3">${renderRecords(s, currentPage, true)}</div></section>`
  }
  const recordName = (root: HTMLElement) => root.closest<HTMLElement>('[data-rec3]')?.dataset.rec3 || currentPage
  function refreshRecords(root: HTMLElement, focusKey = '', sel = false) {
    const el = root.closest<HTMLElement>('[data-rec3]'),
      n = recordName(root)
    let host
    if (root.closest<HTMLElement>('.desk3')) {
      host = q('#deskZone3')
      let pos = host.querySelector<HTMLElement>('.board3')?.scrollLeft || 0
      host.innerHTML = renderWorkspace()
      if (pos) host.querySelector<HTMLElement>('.board3')?.scrollTo(pos, 0)
      for (const node of scope.querySelectorAll<HTMLElement>('#gallery .uTile [data-rec3]')) {
        const name = node.dataset.rec3
        if (name === n || name === currentPage) node.innerHTML = runtime.recordViews.renderCollection(runtime.recordModel.getGridState(name), name, false)
      }
    } else if (el) {
      host = el
      let pos = el.querySelector<HTMLElement>('.board3')?.scrollLeft || 0
      host.innerHTML = runtime.recordViews.renderCollection(runtime.recordModel.getGridState(n), n, !!+el.dataset.big3!)
      if (pos) el.querySelector<HTMLElement>('.board3')?.scrollTo(pos, 0)
      if (q('#deskZone3') && currentPage === n) q('#deskZone3').innerHTML = renderWorkspace()
    }
    if (!host || !focusKey) return
    const target = host.querySelector<HTMLElement>(focusKey)
    target?.focus({ preventScroll: true })
    if (sel && target instanceof HTMLInputElement) target.select()
  }
  function applyRecordAction(b: HTMLElement, e: UiEvent, cmd: string = b.dataset.ra!, choice: number|null = null) {
    const n = recordName(b),
      s = runtime.recordModel.getGridState(n),
      [a, m] = cmd.split(':'),
      k = +m,
      visible = runtime.recordModel.filterAndSort(s, n)
    let focus = '[data-ra="' + cmd + '"]',
      select = false
    const setAmount = (row: Row, num: number) => {
      if (row.amount !== num) {
        s.history.unshift({ id: row.id, before: runtime.recordModel.formatAmount(row.amount), after: runtime.recordModel.formatAmount(num) })
        row.amount = num
      }
    }
    if (choice !== null) {
      focus = '[data-field3="' + cmd + '"]'
      if (a === 'source') {
        for (let key of groups.data.items) runtime.recordModel.recordStates[key] = runtime.recordModel.createGridState(key, choice)
        runtime.mount.renderResults()
        return
      }
      if (a === 'key' || a === 'op') {
        s.rule[k][a] = choice
        if (a === 'key') s.rule[k].num = [150000, 50, 12][choice]
      } else if (a === 'mapping') {
        s.mapping[k] = choice
        s.confirmed = false
      } else if (a in s) Object.assign(s, { [a]: choice })
      s.page = 0
    } else
      switch (a) {
        case 'gridPage': {
          const old = currentPage
          currentPage = [
            'DataGrid',
            'FilterBuilder',
            'ColumnChooser',
            'TreeGrid',
            'InlineEdit',
            'BulkActions',
            'Details',
            'PivotGrid',
            'RecordBoard',
          ][k]
          if (old !== currentPage) {
            const next = runtime.recordModel.getGridState(currentPage)
            for (let key of [
              'rows',
              'history',
              'sel',
              'id',
              'columns',
              'hide',
              'stage',
              'page',
              'sort',
              'sign',
              'query',
            ])
              Object.assign(next, { [key]: s[key as keyof GridState] })
            next.rule = s.rule
            if (currentPage === 'FilterBuilder' && !s.rule.length) next.rule = runtime.recordModel.createGridState('FilterBuilder').rule
            next.or = s.or
            next.panel = runtime.recordModel.createGridState(currentPage).panel
            next.edit = -1
          }
          break
        }
        case 'unfilter':
          s.query = ''
          s.stage = 0
          s.rule = []
          s.page = 0
          break
        case 'reset':
          for (let name of groups.data.items) runtime.recordModel.recordStates[name] = runtime.recordModel.createGridState(name, s.src)
          currentPage = 'DataGrid'
          runtime.mount.renderResults()
          return
        case 'panel':
          s.panel = s.panel === m || m === 'off' ? '' : m
          s.edit = -1
          break
        case 'newRule':
          if (s.rule.length < 6) s.rule.push({ key: 1, op: 0, num: 50 })
          else notify(msg("Allowed up to six conditions"))
          break
        case 'del':
          s.rule.splice(k, 1)
          s.page = 0
          break
        case 'or':
          s.or = k
          s.page = 0
          break
        case 'sort':
          s.sign = s.sort === k ? -s.sign : 1
          s.sort = k
          s.page = 0
          break
        case 'pg':
          s.page += k
          break
        case 'expand':
        case 'col':
        case 'mark':
        case 'pin': {
          const key = { expand: 'open', col: 'hide', mark: 'sel', pin: 'pins' }[a],
            arr = s[key as 'open' | 'hide' | 'sel' | 'pins']
          if (a === 'mark' && e.shiftKey && s.anchor != null) {
            const x = visible.findIndex((r) => r.id === s.anchor),
              y = visible.findIndex((r) => r.id === k)
            if (x >= 0) {
              s.sel = visible.slice(Math.min(x, y), Math.max(x, y) + 1).map((r) => r.id)
              break
            }
          }
          if (a === 'mark') s.anchor = k
          arr.includes(k) ? arr.splice(arr.indexOf(k), 1) : arr.push(k)
          break
        }
        case 'all':
          s.sel = visible.every((r) => s.sel.includes(r.id)) ? [] : visible.map((r) => r.id)
          break
        case 'clearSel':
          s.sel = []
          break
        case 'assign': {
          let cnt = 0
          for (let r of visible)
            if (s.sel.includes(r.id) && s.actor !== r.owner) {
              s.history.unshift({ id: r.id, before: runtime.recordModel.owners[r.owner], after: runtime.recordModel.owners[s.actor] })
              r.owner = s.actor
              cnt++
            }
          notify(`${msg("Altered records")} | ` + cnt)
          s.sel = []
          break
        }
        case 'left':
        case 'right': {
          let j = k + (a === 'left' ? -1 : 1)
          ;[s.columns[k], s.columns[j]] = [s.columns[j], s.columns[k]]
          break
        }
        case 'resetCols':
          s.columns = [1, 2, 3, 4, 5]
          s.hide = []
          break
        case 'pick':
        case 'inspect':
          if ((e.ctrlKey || e.shiftKey || e.metaKey) && n === 'DataGrid') return applyRecordAction(b, e, 'mark:' + k)
          s.id = k
          s.edit = -1
          if (a === 'inspect') s.panel = 'detail'
          break
        case 'next':
        case 'prev':
          s.id = (s.id + (a === 'next' ? 1 : s.rows.length - 1)) % s.rows.length
          s.edit = -1
          break
        case 'edit':
          s.id = k
          s.edit = k
          focus = '[data-numedit3]'
          select = true
          break
        case 'cancelEdit':
          s.edit = -1
          break
        case 'commit': {
          const input = b.closest<HTMLElement>('.edit3')!.querySelector<HTMLInputElement>('input')
          if (!input!.value.trim() || !input!.checkValidity()) {
            input!.setAttribute('aria-invalid', 'true')
            input!.focus()
            notify(msg("Indicate the full amount of 0 to 999 999 999 ₽"), false)
            return
          }
          setAmount(s.rows[k], +input!.value)
          s.edit = -1
          notify(msg("Change retained"))
          break
        }
        case 'recover':
          s.recovered = true
          s.query = ''
          s.stage = 0
          s.rule = []
          s.mode = 0
          s.page = 0
          break
        case 'pane':
          s.pane = k
          break
        case 'point':
          s.tab = k
          break
        case 'day':
          s.day = k
          break
        case 'mode':
          s.mode = k
          break
        case 'facet':
          s.mode = s.mode === k + 1 ? 0 : k + 1
          break
        case 'saveView':
          s.view = JSON.parse(JSON.stringify({ stage: s.stage, query: s.query, rule: s.rule, or: s.or }))
          break
        case 'useView':
          Object.assign(s, JSON.parse(JSON.stringify(s.view)))
          break
        case 'version':
          setAmount(s.rows[s.id], k)
          break
        case 'advance':
        case 'back3':
        case 'lane3': {
          const r = s.rows[k],
            next = choice ?? (a === 'lane3' ? +cmd.split(':')[2] : r.stage + (a === 'back3' ? -1 : 1)),
            names = runtime.picker.dataSources[s.src][4].split('|')
          if (next !== r.stage && next >= 0 && next <= 3) {
            s.history.unshift({ id: k, before: names[r.stage], after: names[next] })
            r.stage = next
            r.pct = [20, 55, 80, 100][next]
            s.id = k
          }
          break
        }
        case 'accept':
          s.confirmed = true
          break
        case 'jump': {
          const h = b.closest<HTMLElement>('.rec3')
          h!.querySelector<HTMLElement>('.virt3')!.scrollTop = (+h!.querySelector<HTMLInputElement>('[data-jump3]')!.value - 1) * 44
          return
        }
        case 'csv': {
          const keys = [0, ...s.columns.filter((i) => !s.hide.includes(i))],
            toLine = (arr: Child[]) => keys.map(i => '"' + String(arr[i]).replaceAll('"', '""') + '"').join(',')
          saveAs(
            '\ufeff' +
              [
                toLine(runtime.recordViews.columnNames(s)),
                ...visible.map((r) =>
                  toLine([
                    r.name,
                    runtime.picker.dataSources[s.src][4].split('|')[r.stage],
                    runtime.recordModel.owners[r.owner],
                    r.amount,
                    r.pct,
                    r.date + ` ${msg("Dec")}.`,
                  ]),
                ),
              ].join('\r\n'),
            'view.csv',
            'text/csv',
          )
          return
        }
      }
    refreshRecords(b, focus, select)
  }
  listen(scope, 'fieldpick', (e) => {
    if (e.target.closest<HTMLElement>('.rec3,.desk3')) applyRecordAction(e.target, e, e.detail.key, e.detail.index)
  })
  listen(scope, 'click', (e) => {
    let b = e.target.closest<HTMLElement>('[data-ra]')
    if (!b) return
    if (b.closest<HTMLElement>('.rec3,.desk3')) applyRecordAction(b, e)
  })
  listen(
    scope,
    'keydown',
    (e) => {
      const b = e.target
      if (b.matches('[data-numedit3]') && ['Escape', 'Enter'].includes(e.key)) {
        e.preventDefault()
        e.stopPropagation()
        applyRecordAction(b, e, e.key === 'Enter' ? 'commit:' + runtime.recordModel.getGridState(recordName(b)).edit : 'cancelEdit')
      }
    },
    true,
  )
  listen(scope, 'input', (e) => {
    const b = e.target
    if (!b.matches('[data-find3],[data-rule3]')) return
    const s = runtime.recordModel.getGridState(recordName(b)),
      isFind = b.hasAttribute('data-find3'),
      pos = b.selectionStart
    if (isFind) s.query = b.value
    else {
      const v = b.value.replace(/[^0-9]/g, '').slice(0, 9)
      s.rule[+b.dataset.rule3!].num = v === '' ? '' : Number(v)
    }
    s.page = 0
    const key = isFind ? '[data-find3]' : '[data-rule3="' + b.dataset.rule3 + '"]'
    refreshRecords(b, key)
    if (root.activeElement!.matches(key)) (root.activeElement as HTMLInputElement).setSelectionRange(pos, pos)
  })
  listen(
    scope,
    'scroll',
    (e) => {
      const el = e.target
      if (el.matches?.('.virt3')) {
        const start = Math.floor(el.scrollTop / 44)
        let inner = el.querySelector<HTMLElement>('.virtInner3')
        inner!.style.transform = 'translateY(' + start * 44 + 'px)'
        inner!.innerHTML = virtualRows(runtime.recordModel.getGridState('VirtualTable'), start)
      }
    },
    true,
  )

  let draggedColumn: HTMLElement | null = null
  listen(scope, 'dragstart', (e) => {
    const t = e.target.closest<HTMLElement>('[data-object3]')
    if (!t) return
    draggedColumn = t
    e.dataTransfer!.setData('text/plain', t.dataset.object3!)
    t.classList.add('ghost3')
  })
  listen(scope, 'dragover', (e) => {
    let col = e.target.closest<HTMLElement>('[data-lane3]')
    if (!col || !draggedColumn || draggedColumn.closest<HTMLElement>('.board3') !== col.closest<HTMLElement>('.board3')) return
    e.preventDefault()
    scope.querySelectorAll<HTMLElement>('.dropMark3').forEach((el) => el.classList.remove('dropMark3'))
    col.classList.add('dropMark3')
  })
  listen(scope, 'drop', (e) => {
    let col = e.target.closest<HTMLElement>('[data-lane3]')
    if (col && draggedColumn && draggedColumn.closest<HTMLElement>('.board3') === col.closest<HTMLElement>('.board3')) {
      e.preventDefault()
      let id = draggedColumn.dataset.object3
      draggedColumn = null
      applyRecordAction(col, e, 'lane3:' + id + ':' + col.dataset.inlineGroup)
    }
  })
  listen(scope, 'dragend', () => {
    draggedColumn = null
    scope.querySelectorAll<HTMLElement>('.dropMark3,.ghost3').forEach((t) => t.classList.remove('ghost3', 'dropMark3'))
  })
  return { renderRecords, virtualRows }
}
