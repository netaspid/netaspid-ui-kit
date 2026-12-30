import type { Runtime } from '../runtime'
import type { Recipe, Composition } from '../model'
import { esc, icon } from './surface'

export function createInputActions(runtime: Runtime) {
  const { msg, products, range, notify, listen, scope, root, drawAll, linkTo } = runtime.surface
  function weekdays() {
    return [msg("Mon"), msg("Tue"), msg("Wed"), msg("Thu"), msg("Fri"), msg("Sat"), msg("Sun")].map(runtime.primitives.mutedText).join('')
  }

  function refreshControl(root: HTMLElement, key: string = '', pos?: number) {
    const n = root.dataset.kit3,
      tmp = root.ownerDocument.createElement('template')
    tmp.innerHTML = runtime.inputs.renderPreset(n!, !!+root.dataset.large3!)
    root.replaceChildren(...tmp.content.firstChild!.childNodes)
    let el = [...root.querySelectorAll<HTMLInputElement>('button,input')].find(
      (e) => e.dataset.ra === key || e.dataset.pickerField === key || e.dataset.val3 === key,
    )
    if (el) {
      el.focus({ preventScroll: true })
      if (pos != null && el.setSelectionRange)
        try {
          el.setSelectionRange(pos, pos)
        } catch {}
    }
  }
  function applyControlAction(root: HTMLElement, cmd: string, index?: number | null, inner = false) {
    let n = root.dataset.kit3,
      o = products[n!] as Recipe,
      s = runtime.inputs.controlStates[n!],
      [m, l, A] = o.recipe,
      [act, t] = cmd.split(':'),
      j = index ?? +t
    if (inner) {
      s = s.inner!
      A = s.options!
    }
    if (o.domain && !inner) runtime.compositions.applyCompositionAction(o as Composition, s, act, j)
    else
      switch (act) {
        case 'clear':
          s.vals.val = ''
          break
        case 'multiple':
          s.i = j
          s.set = s.set.includes(j) ? s.set.filter((x) => x !== j) : s.set.concat(j)
          break
        case 'i':
        case 'k':
          if (m === 'condition' && act === 'i') delete s.vals.amount
          s[act] = j
          s.x = false
          break
        case 'x':
          s.x = !s.x
          break
        case 'capture':
          s.x = !s.x
          break
        case 'inc':
          s.q++
          break
        case 'dec':
          s.q--
          break
        case 'q':
          s.q = j + 1
          break
        case 'set':
          s.set = s.set.includes(j) ? s.set.filter((x) => x !== j) : [...s.set, j]
          break
        case 'selectAll':
          s.set = s.set.length === A.length ? [] : range(A.length)
          break
        case 'up':
        case 'down': {
          let h = j + (act === 'up' ? -1 : 1),
            list = (s.items ??= A.slice())
          ;[list[h], list[j]] = [list[j], list[h]]
          break
        }
        case 'drop':
          ;(s.items ??= A.slice()).splice(j, 1)
          break
        case 'add': {
          let val = s.vals.tag?.trim(),
            items = (s.items ??= A.slice())
          if (val && !items.includes(val)) items.push(esc(val))
          s.vals.tag = ''
          break
        }
        case 'digit':
          s.pin = t === '×' ? '' : t === '←' ? (s.pin || '').slice(0, -1) : ((s.pin || '') + t).slice(0, 4)
          break
        case 'busy':
          s.k = 0
          s.x = true
          break
        case 'copy': {
          if (!navigator.clipboard) {
            notify(msg("Copy the value manually"), false)
            return
          }
          navigator.clipboard
            .writeText(l)
            .then(() => {
              s.x = true
              refreshControl(root)
            })
            .catch(() => notify(msg("Browser has banned copying"), false))
          return
        }
        case 'validate': {
          let el = root.querySelector<HTMLInputElement>('input')
          s.k =
            el!.checkValidity() &&
            (m !== 'ip' ||
              (el!.value.split('.').length === 4 &&
                el!.value.split('.').every((t) => /^\d{1,3}$/.test(t) && +t < 256))) &&
            (m !== 'phone' || el!.value.replace(/\D/g, '').length >= 10)
              ? 1
              : 2
          break
        }
        case 'reset':
          if (inner) runtime.inputs.controlStates[n!].inner = null
          else runtime.inputs.controlStates[n!] = runtime.inputs.createControlState()
          break
      }
    refreshControl(root, cmd)
  }
  listen(scope, 'click', (e) => {
    let b = e.target.closest<HTMLElement>('[data-ra]'),
      root = b?.closest<HTMLElement>('.kit3')
    if (root) applyControlAction(root, b!.dataset.ra!, null, !!b!.closest<HTMLElement>('.sub3'))
  })
  listen(scope, 'fieldpick', (e) => {
    let b = e.target.closest<HTMLElement>('.kit3')
    if (b) applyControlAction(b, e.detail.key, e.detail.index, !!e.target.closest<HTMLElement>('.sub3'))
  })
  listen(scope, 'input', (e) => {
    let el = e.target,
      r = el.closest<HTMLElement>('.kit3'),
      key = el.dataset.val3
    if (!r || !key) return
    let s = runtime.inputs.controlStates[r.dataset.kit3!],
      o = products[r.dataset.kit3!] as Recipe,
      m = o.recipe[0]
    if (el.closest<HTMLElement>('.sub3')) s = s.inner!
    if (key === 'amount') el.value = el.value.replace(/[^0-9]/g, '')
    s.vals[key] = el.value
    if (m === 'otp') {
      s.vals[key] = el.value = el.value.replace(/\D/g, '')
      if (el.value) (el.nextElementSibling as HTMLElement | null)?.focus()
      return
    }
    if (key === 'file') {
      s.file = esc(el.files?.[0]?.name ?? '')
      refreshControl(r)
      return
    }
    if (el.type === 'range') {
      let tmp = root.ownerDocument.createElement('template')
      tmp.innerHTML = runtime.inputs.renderPreset(o.name, false)
      let fresh = tmp.content.firstChild
      for (let h of [
        ...r.querySelectorAll<HTMLElement>('.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]'),
      ]) {
        let at = [
          ...r.querySelectorAll<HTMLElement>(
            '.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]',
          ),
        ].indexOf(h)
        let v = (fresh as HTMLElement).querySelectorAll<HTMLElement>(
          '.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]',
        )[at]
        if (v) h.replaceWith(v.cloneNode(true))
      }
    } else if (['strength', 'markdown', 'format', 'validate'].includes(m) || o.domain)
      refreshControl(r, key, el.selectionStart!)
  })
  listen(scope, 'keydown', (e) => {
    let r = e.target.closest<HTMLElement>('.kit3')
    if (!r) return
    let s = runtime.inputs.controlStates[r.dataset.kit3!]
    if (
      e.target.dataset.ra === 'capture' &&
      s.x &&
      !['Tab', 'Alt', 'Shift', 'Meta', 'Control'].includes(e.key)
    ) {
      e.preventDefault()
      s.x = false
      if (e.key !== 'Escape')
        s.keys = [
          e.ctrlKey ? 'Ctrl' : '',
          e.metaKey ? '⌘' : '',
          e.altKey ? 'Alt' : '',
          e.shiftKey ? 'Shift' : '',
          e.key.toUpperCase(),
        ].filter(Boolean)
      refreshControl(r, 'capture')
    }
    if (e.key === 'Enter' && e.target.dataset.val3 === 'tag') applyControlAction(r, 'add')
  })
  listen(scope, 'pointerdown', (e) => {
    let c = e.target.closest<SVGSVGElement>('.draw3')
    if (!c) return
    let s = runtime.inputs.controlStates[c.closest<HTMLElement>('.kit3')!.dataset.kit3!]
    c.setPointerCapture(e.pointerId)
    let draw = (ev: Pick<PointerEvent, "clientX" | "clientY">, t: string) => {
      let p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(c.getScreenCTM()!.inverse())
      s.ink = (s.ink || '') + t + p.x.toFixed(1) + ' ' + p.y.toFixed(1)
      c.firstElementChild!.setAttribute('d', s.ink)
    }
    draw(e, 'M')
    c.onpointermove = (v: PointerEvent) => draw(v, 'L')
    c.onpointerup = c.onpointercancel = () => (c.onpointermove = null)
  })

  function enhanceSelects() {
    for (let native of scope.querySelectorAll<HTMLSelectElement>('.picker>select:not([data-enhanced])')) {
      if (native.multiple || native.disabled) continue
      const list = [...native.options].map((e) => e.textContent),
        i = native.selectedIndex
      if (i < 0) continue
      let parent = native.parentElement
      parent!.classList.add('selectProxy3')
      native.dataset.enhanced = '1'
      native.hidden = true
      const lbl = native.getAttribute('aria-label') || msg("Selection")
      parent!.insertAdjacentHTML(
        'beforeend',
        runtime.picker.pickerField('native', list, i, native.dataset.ctrl === 'c-density' ? 'grid' : '', lbl),
      )
      let next = parent!.querySelector<HTMLElement>('[data-field3]')
      next!.addEventListener('fieldpick', (event) => {
        const e = event as CustomEvent<{ index: number }>
        e.stopPropagation()
        native.selectedIndex = e.detail.index
        next!.dataset.sel3 = String(e.detail.index)
        next!.querySelector<HTMLElement>('.label3')!.textContent = list[e.detail.index]
        next!.setAttribute('aria-label', lbl + ' | ' + list[e.detail.index])
        native.dispatchEvent(new Event('input', { bubbles: true }))
        native.dispatchEvent(new Event('change', { bubbles: true }))
      })
    }
  }
  function screenLayout(n: string, body: string, large: boolean): string {
    const screen = products[n].screen!,
      parts = screen.slots
    const renderBlock = (z: string) => `<div class="module3">${runtime.primitives.mutedText(products[z].title)}${runtime.inputs.renderPreset(z, false)}</div>`
    return `<section class="screen3 ${large ? 'fullScreen3' : ''}">${runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', 2, screen.icon), '<b>' + screen.head + '</b>'), runtime.primitives.mutedText(screen.sub))}<div class="layout3"><div class="module3">${body}</div>${drawAll(large ? parts : parts.slice(0, 1), renderBlock)}</div>${!large ? `<a class="openTemp3" href="${linkTo('item-' + n)}">${msg("All blocks")} | 4 ${icon('expand')}</a>` : ''}</section>`
  }
  return { enhanceSelects, screenLayout, weekdays }
}
