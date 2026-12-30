import type { Runtime } from '../runtime'
import type { Child, Row, GridState, History } from '../model'
import { esc, icon, pick } from './surface'

export function createRecordViews(runtime: Runtime) {
  const { drawAll, msg, range, table } = runtime.surface
  const tabList = (cmd: string, labels: string[], index: number) =>
    `<div class="tabs3">${drawAll(labels, (l, i) => runtime.primitives.actionButton(cmd + ':' + i, l, '', '', `aria-pressed="${index === i}"`))}</div>`
  const recordLink = (r: Row, cmd = 'inspect', sub = '') =>
    `<button class="obj3" data-ra="${cmd}:${r.id}">${runtime.primitives.marker('', r.id, r.ic)}<span><b>${esc(r.name)}</b><small>${sub || r.ref}</small></span></button>`
  const ownerLabel = (k: number) => runtime.primitives.inlineGroup(runtime.primitives.marker(runtime.recordModel.owners[k], k), runtime.recordModel.owners[k])
  const recordStatus = (s: GridState, r: Pick<Row, "stage">) => runtime.primitives.statusPill(runtime.picker.dataSources[s.src][4].split('|')[r.stage], [2, 0, 3, 1][r.stage])
  const columnNames = (s: GridState) => runtime.recordModel.columnLabels.map((v, i) => (i === 3 ? runtime.picker.dataSources[s.src][1] : v))
  const splitRow = (...args: Child[]) => `<div class="both3">${args.join('')}</div>`
  const units = ['₽', '%', msg("Dec.")]
  function filterPanel(s: GridState) {
    const columns = [runtime.picker.dataSources[s.src][1], msg("Readiness"), msg("Deadline")]
    return `<div class="tools3">${splitRow(runtime.primitives.inlineGroup(icon('filter'), `<b>${msg("Conditions")}</b>`, tabList('or', [msg("All"), msg("Anything")], s.or)), runtime.primitives.actionButton('newRule', msg("Rule"), 'plus'))}
 ${drawAll(s.rule, (r, i) => runtime.picker.filterCondition(columns, r.key, r.op, r.num, i))}${!s.rule.length ? runtime.primitives.mutedText(msg("Showing all records")) : ''}</div>`
  }
  function columnChooser(s: GridState, exp = false) {
    return `<div class="tools3">${splitRow(`<b>${msg("Fields of submission")}</b>`, exp ? runtime.primitives.actionButton('csv', 'CSV', 'download', 'solid3') : runtime.primitives.actionButton('resetCols', msg("Return"), 'reset'))}<div class="colset3">${drawAll(s.columns, (k, i) => splitRow(runtime.primitives.inlineGroup(runtime.primitives.checkbox('col:' + k, !s.hide.includes(k), columnNames(s)[k]), columnNames(s)[k]), runtime.primitives.inlineGroup(runtime.primitives.iconAction('left:' + i, 'left', `${msg("Earlier")} | ` + columnNames(s)[k], !i), runtime.primitives.iconAction('right:' + i, 'right', `${msg("Later")} | ` + columnNames(s)[k], i === s.columns.length - 1))))}</div></div>`
  }
  const timeline = (s: GridState, r: Row) =>
    `<div class="flow3">${drawAll(runtime.picker.dataSources[s.src][4].split('|'), (v, k) => `<button data-ra="point:${k}" aria-pressed="${s.tab === k}"><i>${icon(k <= r.stage ? 'check' : 'clock')}</i><span>${v}</span><small>${k <= r.stage ? msg("Passed") : msg("Plan")}</small></button>`)}</div>` +
    splitRow(
      s.tab ? msg("Post-stage «") + runtime.picker.dataSources[s.src][4].split('|')[s.tab - 1] + '»' : msg("Beginning of work"),
      recordStatus(s, { stage: s.tab }),
    )
  function recordDetails(s: GridState) {
    const r = s.rows[s.id]
    return `<section class="ins3">${splitRow(recordLink(r, 'pick'), runtime.primitives.iconAction('panel:off', 'close', msg("Close the card")))}${splitRow(recordStatus(s, r), runtime.primitives.mutedText(`${msg("Deadline")} | ` + r.date + ` ${msg("December")}`))}${tabList('pane', [msg("Review"), msg("Stages"), msg("Editing")], s.pane || 0)}
 ${s.pane === 2 ? auditTrail(s, r) : s.pane === 1 ? timeline(s, r) : runtime.primitives.stack(splitRow(runtime.primitives.stack(runtime.primitives.mutedText(columnNames(s)[3]), '<strong>' + runtime.recordModel.formatAmount(r.amount) + '</strong>'), runtime.primitives.progressRing(r.pct, runtime.primitives.accentColor(r.id), 64)), splitRow(runtime.primitives.mutedText(msg("Responsible")), ownerLabel(r.owner)), runtime.primitives.miniChart([16, 29, 25, 38, 34, 40, 52, r.pct], r.id), runtime.primitives.mutedText(msg("Dynamics of implementation | 8 measurement")))}
 ${splitRow(runtime.primitives.iconAction('prev', 'left', msg("Previous")), runtime.primitives.actionButton('edit:' + r.id, msg("Change the amount"), 'edit'), runtime.primitives.iconAction('next', 'right', msg("Next Next post")))}${s.edit === r.id ? amountEditor(s, r) : ''}</section>`
  }
  const amountEditor = (s: GridState, r: Row) =>
    `<div class="edit3"><label class="amt3"><input aria-label="${msg("New amount")}" data-numedit3 type="number" min="0" max="999999999" step="1" value="${r.amount}">₽</label>${runtime.primitives.iconAction('commit:' + r.id, 'check', msg("Save the amount"))}${runtime.primitives.iconAction('cancelEdit', 'close', msg("Cancel the amendment"))}</div>`
  const auditTrail = (s: GridState, r?: Row) =>
    runtime.primitives.stack(
      ...s.history
        .filter((x) => r == null || x.id === r.id)
        .map((x) => splitRow(runtime.primitives.mutedText(s.rows[x.id].ref), x.before + icon('right') + x.after)),
      runtime.primitives.mutedText(msg("Reference values | version 1")),
    )
  function renderTable(s: GridState, n: string, big: boolean, rows: Row[], only?: number[]): string {
    const keys = only || [0, ...s.columns.filter((v) => !s.hide.includes(v))],
      head = columnNames(s),
      bulk = ['BulkActions', 'SelectionSummary', 'DataGrid', 'RangeSelection'].includes(n)
    const selected = runtime.recordModel.filterAndSort(s, n).filter((r) => s.sel.includes(r.id))
    const piece = bulk
      ? `<th>${runtime.primitives.checkbox('all', selected.length === runtime.recordModel.filterAndSort(s, n).length, msg("Highlight the results"))}</th>`
      : ''
    let th =
      piece +
      drawAll(
        keys,
        (k) =>
          `<th class="k${k}"><button data-ra="sort:${k}">${head[k]}${icon(s.sort === k ? (s.sign > 0 ? 'up' : 'down') : 'sort')}</button></th>`,
      )
    const body = drawAll(rows, (r) => {
      const id = r.id,
        opened = s.open.includes(id)
      const a = drawAll(keys, (k) => {
        const value =
          k === 0
            ? runtime.primitives.inlineGroup(
                n === 'PinnedRows'
                  ? runtime.primitives.actionButton(
                      'pin:' + id,
                      '',
                      'pin',
                      'sq3',
                      `aria-label="${msg("Secure")} ` + r.name + '" aria-pressed="' + s.pins.includes(id) + '"',
                    )
                  : '',
                recordLink(r, n === 'RowExpansion' ? 'expand' : 'inspect'),
              )
            : k === 1
              ? recordStatus(s, r)
              : k === 2
                ? ownerLabel(r.owner)
                : k === 3
                  ? s.edit === id && s.panel !== 'detail'
                    ? amountEditor(s, r)
                    : `<button class="money3" data-ra="edit:${id}">${runtime.recordModel.formatAmount(r.amount)} ${n === 'InlineEdit' || n === 'AuditTrail' ? icon('edit') : ''}</button>`
                  : k === 4
                    ? `<div class="prog3">${runtime.primitives.meter(r.pct, 100, r.stage === 3 ? 1 : 0)}${r.pct} %</div>`
                    : runtime.cards.num2(r.date) + ` ${msg("Dec")}.`
        return `<td class="k${k}">${value}</td>`
      })
      return `<tr class="${(s.sel.includes(id) && bulk) || (s.panel === 'detail' && s.id === id) ? 'marked3' : ''}">${bulk ? '<td>' + runtime.primitives.checkbox('mark:' + id, s.sel.includes(id), `${msg("Select")} ` + r.name) + '</td>' : ''}${a}</tr>${n === 'RowExpansion' && opened ? `<tr><td colspan="${keys.length}">${splitRow(ownerLabel(r.owner), recordStatus(s, r), r.pct + ' % | ' + r.date + ` ${msg("Dec")}.`)}</td></tr>` : ''}`
    })
    return `<div class="scroll3"><table class="grid3"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`
  }
  function renderGrid(s: GridState, n: string, big: boolean): string {
    const rows = runtime.recordModel.filterAndSort(s, n),
      take = big ? 6 : 3,
      max = Math.max(1, Math.ceil(rows.length / take))
    s.page = Math.min(s.page, max - 1)
    const short = !big || s.panel === 'detail',
      view = rows.slice(take * s.page, take * (s.page + 1))
    const header = splitRow(
      `<label class="find3">${icon('search')}<input type="search" data-find3 placeholder="${msg("Name or number")}" aria-label="${msg("Search for records")}" value="${esc(s.query)}"></label>`,
      runtime.primitives.inlineGroup(
        runtime.primitives.actionButton(
          'panel:filter',
          msg("Filters") + (s.rule.length ? ' | ' + s.rule.length : ''),
          'filter',
          '',
          'aria-pressed="' + (s.panel === 'filter') + '"',
        ),
        runtime.primitives.iconAction('panel:columns', 'table', msg("Set up columns")),
        big ? runtime.primitives.iconAction('csv', 'download', msg("Download CSV")) : '',
      ),
    )
    const filter = s.panel === 'filter' ? filterPanel(s) : s.panel === 'columns' ? columnChooser(s) : ''
    const chosen = rows.filter((r) => s.sel.includes(r.id)),
      cnt = chosen.length
    const basket =
      cnt && ['BulkActions', 'SelectionSummary', 'DataGrid', 'RangeSelection'].includes(n)
        ? `<div class="basket3">${splitRow(runtime.primitives.inlineGroup(runtime.primitives.iconAction('clearSel', 'close', msg("Remove allocation")), `<b>${msg("Selected")} ` + cnt + '</b>', runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(chosen))), n === 'SelectionSummary' ? `${msg("Average")} ` + runtime.recordModel.formatAmount(Math.round(runtime.recordModel.totalAmount(chosen) / cnt)) : runtime.primitives.inlineGroup(runtime.picker.pickerField('actor', runtime.recordModel.owners, s.actor, 'user', msg("Designate")), runtime.primitives.actionButton('assign', msg("Designate"), '', 'solid3')))}</div>`
        : ''
    let viewcols = short ? [0, ...s.columns.filter((k) => !s.hide.includes(k)).slice(0, 2)] : null
    if (!big && n === 'FilterBuilder') viewcols = [0, [3, 4, 5][s.rule[0]?.key || 0]]
    if (short && ['InlineEdit', 'AuditTrail', 'ProgressTable', 'RowExpansion'].includes(n))
      viewcols = [0, n === 'ProgressTable' ? 4 : 3]
    if (!big && n === 'ColumnChooser') viewcols = null
    const grid = rows.length ? renderTable(s, n, big, view, viewcols!) : emptyState(0)
    const total = splitRow(
      runtime.primitives.mutedText(
        rows.length
          ? `${s.page * take + 1} / ${Math.min((s.page + 1) * take, rows.length)} ${msg("from")} ${rows.length}`
          : msg("No records"),
      ),
      big ? '<b>' + runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(rows)) + '</b>' : '',
      runtime.primitives.inlineGroup(
        runtime.primitives.iconAction('pg:-1', 'left', msg("Previous page"), s.page === 0),
        runtime.primitives.iconAction('pg:1', 'right', msg("Next page"), s.page >= max - 1),
      ),
    )
    return runtime.primitives.stack(
      big || n === 'DataGrid' ? header : '',
      filter,
      basket,
      `<div class="${s.panel === 'detail' ? 'split3' : 'plain3'}">${runtime.primitives.stack(grid, total)}${s.panel === 'detail' ? recordDetails(s) : ''}</div>`,
      n === 'AuditTrail' ? auditTrail(s) : '',
    )
  }
  function emptyState(i: number) {
    return `<div class="empty3">${runtime.primitives.marker('', [0, 2, 4][i], ['search', 'folder', 'wifi'][i])}<b>${[msg("No match"), msg("It’s empty"), msg("Couldn’t get the data back")][i]}</b>${runtime.primitives.mutedText([msg("Change the request or remove the terms"), msg("Add the notes"), msg("The last attempt at 10:34")][i])}${runtime.primitives.actionButton('recover', [msg("Reset"), msg("Update"), msg("Retry")][i], 'refresh')}</div>`
  }
  const groupRows = (s: GridState, index: keyof Row) => range(4).map((k) => runtime.recordModel.filterAndSort(s, '').filter((r) => r[index] === k))
  const recordPair = (s: GridState, n?: string) =>
    splitRow(
      runtime.picker.pickerField(
        'id',
        s.rows.map((r) => r.name),
        s.id,
        'folder',
        msg("Recording"),
      ),
      recordStatus(s, s.rows[s.id]),
    )
  function recordTree(s: GridState, n: string) {
    const by = s.mode ? 'stage' : 'owner',
      names = s.mode ? runtime.picker.dataSources[s.src][4].split('|') : runtime.recordModel.owners
    return runtime.primitives.stack(
      tabList('mode', [msg("Responsible"), msg("Phase")], s.mode),
      ...groupRows(s, by).map((arr, k) => {
        const opened = s.open.includes(k)
        return `<div class="tree3">${splitRow(runtime.primitives.actionButton('expand:' + k, esc(names[k]) + ' | ' + arr.length, opened ? 'chevron-down' : 'chevron-right', 'bare3', 'aria-expanded="' + opened + '"'), '<b>' + runtime.recordModel.formatAmount(n === 'GroupedRows' ? Math.round(runtime.recordModel.totalAmount(arr) / (arr.length || 1)) : runtime.recordModel.totalAmount(arr)) + '</b>')}${opened ? '<div>' + drawAll(arr, (r) => runtime.primitives.stack(splitRow(recordLink(r, 'pick'), recordStatus(s, r), runtime.recordModel.formatAmount(r.amount)), s.id === r.id ? splitRow(runtime.primitives.meter(r.pct, 100, 1), runtime.primitives.mutedText(r.pct + ' % | ' + r.date + ` ${msg("December")} | ` + runtime.recordModel.owners[r.owner])) : '')) + '</div>' : ''}</div>`
      }),
      n === 'GroupedRows' ? runtime.primitives.mutedText(msg("Average amount per group is shown")) : '',
    )
  }
  const renderCollection = (s: GridState, n: string, big: boolean): string => {
    const r = s.rows[s.id],
      id = r.id,
      avg = (a: Row[]) => Math.round(runtime.recordModel.totalAmount(a) / a.length),
      names = runtime.picker.dataSources[s.src][4].split('|'),
      rows = s.rows
    const f = runtime.picker.pickerField
    if (n === 'VirtualTable')
      return runtime.primitives.stack(
        splitRow(
          '<b>' + (rows.length) + ` ${msg("record")}</b>`,
          runtime.primitives.inlineGroup(
            `<label class="amt3"><input data-jump3 value="1" type="number" min="1" max="${rows.length}" aria-label="${msg("Record number")}"></label>`,
            runtime.primitives.iconAction('jump', 'enter', msg("Room")),
          ),
        ),
        `<div class="virt3" tabindex="0"><div style="height:${(rows.length) * 44}px"><div class="virtInner3">${runtime.recordActions.virtualRows(s, 0)}</div></div></div>`,
      )
    if (n === 'TreeGrid' || n === 'GroupedRows') return recordTree(s, n)
    if (n === 'FilterBuilder' && s.panel === '' && !big)
      return runtime.primitives.stack(runtime.primitives.actionButton('panel:filter', msg("Open the filters"), 'filter'), renderGrid(s, n, big))
    if (n === 'EmptyState' && !s.recovered)
      return runtime.primitives.stack(tabList('mode', [msg("Search"), msg("New base"), msg("Mistake")], s.mode), emptyState(s.mode))
    if (n === 'Timeline') return runtime.primitives.stack(recordPair(s), timeline(s, r))
    if (n === 'LogViewer')
      return runtime.primitives.stack(
        tabList('mode', [msg("All"), 'INFO', 'WARN', 'ERROR'], s.mode),
        ...rows
          .slice(0, big ? 9 : 5)
          .filter((i) => !s.mode || i.id % 3 === s.mode - 1)
          .map((a) =>
            splitRow(
              runtime.primitives.mutedText('11:' + runtime.cards.num2(43 - a.id)),
              runtime.primitives.statusPill(['INFO', 'WARN', 'ERROR'][a.id % 3], [0, 3, 4][a.id % 3]),
              recordLink(a, 'pick'),
              a.id === id ? runtime.primitives.mutedText([msg("Save"), msg("Waiting"), msg("Offline")][a.id % 3]) : '',
            ),
          ),
      )
    if (n === 'List' || n === 'RecordGallery' || n === 'ProgressTable') {
      const layout = n === 'RecordGallery' ? 'boxes3' : 'items3'
      return runtime.primitives.stack(
        splitRow(
          f('stage', [msg("All stages"), ...names], s.stage, 'filter', msg("Phase")),
          runtime.primitives.actionButton('sort:4', msg("Progress"), s.sign === 1 ? 'up' : 'down'),
        ),
        `<div class="${layout}">${drawAll(runtime.recordModel.filterAndSort(s, n).slice(0, big ? 12 : 4), (a) => `<article class="${a.id === s.id ? 'em3' : ''}">${splitRow(recordLink(a, 'pick'), runtime.primitives.progressRing(a.pct, runtime.primitives.accentColor(a.stage), 40))}${n === 'RecordGallery' || a.id === s.id ? splitRow(recordStatus(s, a), runtime.recordModel.formatAmount(a.amount)) : ''}${a.id === s.id ? splitRow(ownerLabel(a.owner), runtime.cards.num2(a.date) + ` ${msg("Dec")}.`) : ''}</article>`)}</div>`,
      )
    }
    if (n === 'PivotGrid' || n === 'ResourceMatrix') {
      const mx = n === 'ResourceMatrix'
      return runtime.primitives.stack(
        tabList('mode', [msg("Number of"), msg("Sum")], s.mode),
        `<div class="scroll3">${table(
          [msg("Team"), ...(mx ? [msg("1 to 7 Dec."), msg("8 to 14 Dec."), msg("15 to 21 Dec."), msg("22 to 28 Dec.")] : names), msg("Total")],
          groupRows(s, 'owner').map((arr, i) => [
            runtime.recordModel.owners[i],
            ...range(4).map((j) => {
              const bucket = arr.filter((r) => (mx ? Math.floor((r.date - 1) / 7) === j : r.stage === j))
              return `<span class="matrix3" style="--shade:${bucket.length * 14}%">${bucket.length ? (s.mode ? runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(bucket)) : bucket.length) : ' / '}</span>`
            }),
            s.mode ? runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(arr)) : arr.length,
          ]),
        )}</div>`,
        splitRow(runtime.primitives.mutedText(msg("All the notes")), s.mode ? runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(rows)) : rows.length),
      )
    }
    if (n === 'SavedViews')
      return runtime.primitives.stack(
        splitRow(
          runtime.picker.pickerField('stage', [msg("All"), ...names], s.stage, 'bookmark', msg("Phase")),
          runtime.primitives.actionButton('saveView', msg("Save"), 'save'),
        ),
        s.view ? runtime.primitives.actionButton('useView', `${msg("My look")} | ` + [msg("All"), ...names][s.view.stage!], 'bookmark') : '',
        renderGrid(s, n, big),
      )
    if (n === 'FacetBrowser')
      return runtime.primitives.stack(
        runtime.primitives.inlineGroup(
          ...runtime.recordModel.owners.map((m, i) =>
            runtime.primitives.actionButton(
              'facet:' + i,
              m + ' | ' + groupRows(s, 'owner')[i].length,
              'user',
              '',
              'aria-pressed="' + (s.mode === i + 1) + '"',
            ),
          ),
        ),
        renderGrid(s, n, big),
      )
    if (n === 'SortStack')
      return runtime.primitives.stack(
        runtime.primitives.inlineGroup(
          runtime.primitives.statusPill(msg("1 | Phase")),
          f('mode', [msg("2 | First expensive"), msg("2 | Cheap first")], s.mode, 'sort', msg("Then")),
        ),
        renderGrid(s, n, big),
      )
    if (n === 'RowDiff' || n === 'CellHistory' || n === 'Deduplication') {
      const before = runtime.recordModel.getRows()[id].amount,
        old = Math.round(before * 0.9),
        dupe = n === 'Deduplication'
      return runtime.primitives.stack(
        recordPair(s),
        runtime.primitives.mutedText(
          dupe
            ? msg("Current entry and import one at a time ID")
            : n === 'CellHistory'
              ? msg("History of the sum")
              : msg("Comparison of redactions"),
        ),
        `<div class="scroll3">${table([msg("Field"), dupe ? msg("Import") : 'v1', msg("Now")], [[columnNames(s)[3], runtime.recordModel.formatAmount(old), runtime.recordModel.formatAmount(r.amount)], ...(!s.mode ? [[msg("Phase"), names[r.stage], names[r.stage]]] : [])])}</div>`,
        splitRow(
          n === 'RowDiff'
            ? runtime.primitives.actionButton('mode:' + +!s.mode, s.mode ? msg("All fields") : msg("Only change"), 'diff')
            : runtime.primitives.actionButton('version:' + old, dupe ? msg("Take from imports") : msg("Return v1"), 'undo'),
          runtime.primitives.actionButton('version:' + before, dupe ? msg("Leave yours") : msg("Return v2"), 'redo'),
        ),
        auditTrail(s, r),
      )
    }
    if (n === 'DataQuality')
      return runtime.primitives.stack(
        runtime.primitives.mutedText(msg("Readiness below the threshold")),
        tabList('mode', ['30 %', '60 %', '90 %'], s.mode),
        ...rows
          .filter((x) => x.pct < (s.mode + 1) * 30)
          .map((a) => splitRow(recordLink(a, 'pick'), runtime.primitives.statusPill(a.pct + ' %', 3), a.id === id ? runtime.recordModel.formatAmount(a.amount) : '')),
      )
    if (n === 'ImportMapping')
      return runtime.primitives.stack(
        ...['title', 'owner', 'total'].map((m, i) =>
          splitRow(
            '<code>' + m + '</code>',
            icon('right'),
            f('mapping:' + i, [msg("Title:"), msg("Responsible"), msg("Sum")], s.mapping[i], '', `${msg("Field")} ` + m),
          ),
        ),
        new Set(s.mapping).size !== 3
          ? runtime.primitives.statusPill(msg("Duplicate field"), 4)
          : runtime.primitives.actionButton('accept', s.confirmed ? msg("Scheme accepted") : msg("Accept the scheme"), 'check', 'solid3'),
      )
    if (n === 'ExportBuilder')
      return runtime.primitives.stack(
        columnChooser(s, true),
        runtime.primitives.mutedText(rows.length + ` ${msg("lineage")} | UTF-8`),
        renderTable(s, n, big, rows.slice(0, 2)),
      )
    if (n === 'GridTotals')
      return runtime.primitives.stack(
        tabList('mode', [msg("Sum"), msg("Average"), msg("Maximum")], s.mode),
        renderTable(s, n, big, rows.slice(0, 4), [0, 3]),
        splitRow(
          `${msg("Po Po")} ` + rows.length + ` ${msg("note-book")}`,
          runtime.recordModel.formatAmount([runtime.recordModel.totalAmount(rows), avg(rows), Math.max(...rows.map((v) => v.amount))][s.mode]),
        ),
      )
    if (n === 'TransposedGrid') {
      const a = rows[(id + 1) % rows.length]
      return runtime.primitives.stack(
        recordPair(s),
        `<div class="scroll3">${table(
          [msg("Field"), esc(r.name), esc(a.name)],
          [
            [msg("Sum"), runtime.recordModel.formatAmount(r.amount), runtime.recordModel.formatAmount(a.amount)],
            [msg("Phase"), recordStatus(s, r), recordStatus(s, a)],
            [msg("Readiness"), r.pct + ' %', a.pct + ' %'],
          ],
        )}</div>`,
      )
    }
    if (n === 'RecordBoard')
      return `<div class="board3">${drawAll(groupRows(s, 'stage'), (a, i) => `<div class="vgroup3" data-lane3="${i}">${runtime.primitives.statusPill(names[i] + ' | ' + a.length, i)}${drawAll(a, (v) => `<article draggable="true" data-object3="${v.id}" class="${s.id === v.id ? 'chosen3' : ''}">${recordLink(v, 'pick')}${runtime.primitives.meter(v.pct, 100, i)}${s.id === v.id ? splitRow(ownerLabel(v.owner), runtime.primitives.mutedText(v.date + ` ${msg("Dec")}.`)) : ''}${splitRow(runtime.primitives.iconAction('back3:' + v.id, 'left', `${msg("Previous stage")} | ` + v.name, i === 0), runtime.recordModel.formatAmount(v.amount), runtime.primitives.iconAction('advance:' + v.id, 'right', `${msg("Next stage")} | ` + v.name, i === 3))}</article>`)}</div>`)}</div>`
    if (n === 'RangeSelection') {
      const a = rows.slice(Math.min(s.first, s.last), Math.max(s.first, s.last) + 1)
      s.sel = a.map((o) => o.id)
      return runtime.primitives.stack(
        splitRow(
          f(
            'first',
            rows.map((r) => r.ref),
            s.first,
            '',
            msg("Start"),
          ),
          icon('right'),
          f(
            'last',
            rows.map((r) => r.ref),
            s.last,
            '',
            msg("The End"),
          ),
        ),
        renderTable(s, n, big, a, [0, 3]).replaceAll('role="checkbox"', 'disabled role="checkbox"'),
        splitRow(`${msg("Selected")} | ` + a.length, runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(a))),
      )
    }
    if (n === 'DataCalendar')
      return runtime.primitives.stack(
        splitRow(`<b>${msg("December")} 2026</b>`, runtime.primitives.mutedText(msg("Deadline"))),
        `<div class="cal3">${drawAll([msg("Mon"), msg("Tue"), msg("Wed"), msg("Thu"), msg("Fri"), msg("Sat"), msg("Sun"), ''], runtime.primitives.mutedText)}${drawAll(range(31), (i) => runtime.primitives.actionButton('day:' + (i + 1), i + 1, '', rows.some((r) => r.date === i + 1) ? 'due3' : '', 'aria-pressed="' + (s.day === i + 1) + '"'))}</div>`,
        drawAll(
          rows.filter((r) => r.date === s.day),
          (a) => splitRow(recordLink(a, 'pick'), recordStatus(s, a)),
        ) || runtime.primitives.mutedText(msg("No deadline")),
      )
    if (n === 'DrillDown') {
      const a = groupRows(s, 'owner')
      return runtime.primitives.stack(
        ...a.map((list, i) =>
          splitRow(
            runtime.primitives.actionButton('mode:' + i, runtime.recordModel.owners[i], 'user', '', 'aria-pressed="' + (i === s.mode) + '"'),
            runtime.primitives.meter(runtime.recordModel.totalAmount(list), Math.max(1, ...a.map(runtime.recordModel.totalAmount)), i),
            runtime.recordModel.formatAmount(runtime.recordModel.totalAmount(list)),
          ),
        ),
        renderTable(s, n, big, a[s.mode], [0, 3]),
      )
    }
    return renderGrid(s, n, big)
  }
  return { units, splitRow, recordStatus, renderCollection, columnNames, tabList }
}
