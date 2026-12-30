import type { Runtime } from '../runtime'
import { esc, icon } from './surface'

export function createPicker(runtime: Runtime) {
  const { msg, root, scope, range, searchMatch, drawAll, listen } = runtime.surface
  const operatorSymbols: Record<string, string> = { [msg("At least")]: '≥', [msg("At most")]: '≤', [msg("Equal to")]: '=', [msg("Greater than")]: '>', [msg("Less than")]: '<' }
  const optionIcons: Record<string, string> = {
    [msg("Team")]: 'users',
    [msg("Partners")]: 'handshake',
    [msg("Personal")]: 'lock',
    [msg("Projects")]: 'layers',
    [msg("Deliveries")]: 'truck',
    [msg("Courses")]: 'book',
    [msg("Contracts")]: 'article',
    [msg("Budget")]: 'wallet',
    [msg("Readiness")]: 'gauge',
    [msg("Deadline")]: 'calendar',
    [msg("Compact")]: 'list',
    [msg("Regular")]: 'table',
    [msg("Relaxed")]: 'panels',
    [msg("Yes")]: 'check',
    [msg("No")]: 'close',
    [msg("Start")]: 'clock',
    [msg("Country")]: 'globe',
    [msg("City")]: 'pin-map',
    [msg("Time zone")]: 'clock',
  }
  const optionMark = (text: string, i: number, ic = '') => {
    let sign = operatorSymbols[text],
      id = optionIcons[text] || ic
    if (sign) return `<span class="operator3" aria-hidden="true">${sign}</span>`
    return `<span class="leadmark3" aria-hidden="true">${runtime.primitives.marker(text, i, id)}</span>`
  }
  const pickerField = (key: string, list: string[], idx: number = 0, ic: string = '', lbl: string = msg("Select"), help: string[] = []) => {
    let rich = help.length > 0 && key !== 'source' && key !== 'multiple',
      v = String(list[idx])
    return `<button type="button" class="field3 ${rich ? 'rich3' : ''}" data-field3="${key}" data-opts3="${esc(JSON.stringify(list))}" data-notes3="${esc(JSON.stringify(help))}" data-sel3="${idx}" aria-label="${esc(lbl + ' | ' + v)}" aria-haspopup="listbox" aria-expanded="false">${rich ? optionMark(v, idx, ic === 'user' ? '' : ic) : operatorSymbols[v] ? optionMark(v, idx) : ic ? icon(optionIcons[v] || ic) : ''}<span class="label3">${esc(v)}${rich && help[idx] ? '<small>' + esc(help[idx]) + '</small>' : ''}</span>${icon('chevron-down')}</button>`
  }
  const comparisons = [msg("At least"), msg("At most"), msg("Equal to")]
  function filterCondition(cols: string[], field: number, op: number, scalar: string|number, i = 0, custom = false) {
    const key = custom ? 'i' : 'key:' + i,
      operator = custom ? 'k' : 'op:' + i
    const inp = `<label class="amt3"><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="9" aria-label="${msg("Meaning of condition")} ${i + 1}" ${custom ? 'data-val3="amount"' : 'data-rule3="' + i + '"'} value="${esc(String(scalar))}"><span>${runtime.recordViews.units[field]}</span></label>`
    return `<div class="clause3 ${custom ? 'solo3' : ''}">${pickerField(key, cols, field, 'layers', msg("Field"))}${pickerField(operator, comparisons, op, '', msg("Filter conditions"))}${inp}${custom ? '' : runtime.primitives.iconAction('del:' + i, 'close', msg("Remove the condition"))}</div>`
  }
  let pickerMenu: HTMLElement | null = null,
    pickerTrigger: HTMLElement | null = null,
    focusedOption = 0
  function closePicker(restore = false) {
    if (!pickerMenu) return
    pickerMenu.remove()
    pickerMenu = null
    pickerTrigger?.setAttribute('aria-expanded', 'false')
    if (restore) pickerTrigger?.focus({ preventScroll: true })
    pickerTrigger = null
  }
  function chooseOption(k: number) {
    const source = pickerTrigger,
      key = source!.dataset.pickerField
    closePicker(true)
    source!.dispatchEvent(new CustomEvent('fieldpick', { bubbles: true, detail: { key, index: k } }))
  }
  function openPicker(el: HTMLElement) {
    if (el === pickerTrigger) {
      closePicker()
      return
    }
    closePicker()
    pickerTrigger = el
    const opts = JSON.parse(el.dataset.opts3!),
      notes = JSON.parse(el.dataset.notes3!),
      sel = +el.dataset.sel3!
    const menu = (pickerMenu = root.ownerDocument.createElement('div'))
    menu.className = 'popover3'
    el.setAttribute('aria-expanded', 'true')
    menu.innerHTML = `<label class="find3">${icon('search')}<input type="search" role="combobox" aria-controls="items3" aria-expanded="true" placeholder="${msg("Find an option")}" aria-label="${msg("Filter options")}" autocomplete="off"></label><div role="listbox" id="items3"></div><footer>↑ ↓ &nbsp; ${msg("Selection")} &nbsp; | &nbsp; Enter &nbsp; | &nbsp; Esc</footer>`
    ;(el.closest<HTMLElement>('dialog') || scope).append(menu)
    const input = menu.querySelector<HTMLInputElement>('input'),
      ls = menu.querySelector<HTMLElement>('[role=listbox]')
    const align = () => {
      const r = el.getBoundingClientRect()
      menu.style.width = Math.min(innerWidth - 24, Math.max(265, r.width)) + 'px'
      menu.style.left = Math.max(10, Math.min(innerWidth - menu.offsetWidth - 12, r.left)) + 'px'
      menu.style.top =
        Math.max(
          8,
          Math.min(
            innerHeight - menu.offsetHeight - 10,
            r.bottom + menu.offsetHeight + 12 > innerHeight && r.top > menu.offsetHeight
              ? r.top - menu.offsetHeight - 6
              : r.bottom + 6,
          ),
        ) + 'px'
    }
    const mark = () => {
      for (const n of ls!.children) n.classList.toggle('hover3', +(n as HTMLElement).dataset.numberLabel! === focusedOption)
      const here = ls!.querySelector<HTMLElement>('.hover3')
      here?.scrollIntoView({ block: 'nearest' })
      if (here) input!.setAttribute('aria-activedescendant', here.id)
      else input!.removeAttribute('aria-activedescendant')
    }
    function fill() {
      const ids = range(opts.length).filter((i) => searchMatch(opts[i] + ' ' + (notes[i] || ''), input!.value))
      focusedOption = ids.includes(sel) ? sel : (ids[0] ?? -1)
      ls!.innerHTML =
        drawAll(
          ids,
          (i) =>
            `<button role="option" id="opt3-${i}" data-num3="${i}" tabindex="-1" aria-selected="${sel === i}">${optionMark(opts[i], i)}<span>${esc(opts[i])}${notes[i] ? '<small>' + esc(notes[i]) + '</small>' : ''}</span>${sel === i ? icon('check') : ''}</button>`,
        ) || `<p>${msg("No matches")}</p>`
      align()
      mark()
    }
    input!.oninput = fill
    menu.onkeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        closePicker(true)
      }
      if (e.key === 'Tab') closePicker(true)
      if (e.key === 'Enter') {
        e.preventDefault()
        if (focusedOption >= 0) chooseOption(focusedOption)
      }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        e.preventDefault()
        const ids = [...ls!.querySelectorAll<HTMLButtonElement>('button')].map((b) => +b.dataset.numberLabel!)
        if (ids.length) {
          let i = ids.indexOf(focusedOption)
          focusedOption =
            ids[
              e.key === 'Home'
                ? 0
                : e.key === 'End'
                  ? ids.length - 1
                  : (i + ids.length + (e.key === 'ArrowDown' ? 1 : -1)) % ids.length
            ]
          mark()
        }
      }
    }
    ls!.onclick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button')
      if (b) chooseOption(+b.dataset.numberLabel!)
    }
    fill()
    input!.focus({ preventScroll: true })
  }
  listen(
    scope,
    'pointerdown',
    (e) => {
      if (pickerMenu && !pickerMenu.contains(e.target) && !pickerTrigger!.contains(e.target)) closePicker()
    },
    true,
  )
  listen(scope, 'click', (e) => {
    const f = e.target.closest<HTMLElement>('[data-field3]')
    if (f) openPicker(f)
  })
  listen(scope, 'keydown', (e) => {
    if (e.key === 'ArrowDown' && e.target.matches('[data-field3]')) {
      e.preventDefault()
      openPicker(e.target)
    }
  })
  listen(window, 'hashchange', () => closePicker())
  listen(window, 'resize', () => closePicker())
  listen(
    scope,
    'scroll',
    (e) => {
      if (pickerMenu && !pickerMenu.contains(e.target)) closePicker()
    },
    true,
  )
  const dataSources: [string, string, string, string, string, string[]][] = [
    [
      msg("Projects"),
      msg("Budget"),
      'PR',
      msg("Website update|Mobile account|Brand identity|Storefront|Delivery service|Sales analytics|Learning platform|Personal account|Team portal|Loyalty Programme|Pickup locations|Design system"),
      msg("Design|Development|Launch|Done"),
      [
        'palette',
        'phone',
        'shapes',
        'shop',
        'truck',
        'bar-chart',
        'education',
        'user',
        'users',
        'heart',
        'pin-map',
        'components',
      ],
    ],
    [
      msg("Deliveries"),
      msg("Cost"),
      'SH',
      msg("Kazan / Perm|Samara / Ufa|Tula / Moscow|Omsk / Tomsk|Lipetsk / Oryol|Moscow / Tver|Kursk / Bryansk|Sochi / Krasnodar|Perm / Ufa|Tula / Ryazan|Moscow / Yaroslavl|Kirov / Kazan"),
      msg("Assembly|On the way|Awaiting pickup|Delivered"),
      ['truck', 'rail', 'parcel', 'warehouse'],
    ],
    [
      msg("Contracts"),
      msg("Sum"),
      'DC',
      msg("Lighthouse|Line|Arch|Spectrum|Quadro|Pole|Vertical|Ladoga|Contour|Prometheus|Granite|Arrow"),
      msg("Draft|Review|Signed|Closed"),
      ['article', 'approval', 'sign', 'book'],
    ],
    [
      msg("Courses"),
      msg("Revenue"),
      'ED',
      msg("Typography|3D modeling|Analysis of data|Photography|SQL|Engineering|Animation|Illustration|Economy|Web design|Architecture|Mathematics"),
      msg("Set|Training|Exam|Completed"),
      ['education', 'book', 'article', 'image'],
    ],
  ]
  return { dataSources, filterCondition, pickerField, operatorSymbols, comparisons }
}
