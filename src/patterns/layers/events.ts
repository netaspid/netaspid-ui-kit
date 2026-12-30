import type { Runtime } from '../runtime'
import type { Pool, UiEvent } from '../model'
import { esc, icon, themes, styles } from './surface'
import shared from '../../assets/tokens/shared.json'

export function createEvents(runtime: Runtime) {
  const { msg, searchMatch, ink, density, go, notify, listen, scope, cmdResults, root, openDialog, btn, q, popup, products, clip, txt, showList, ib, command, chip, lastPoint, saveAs, asJSON, S, T, name, drawer } = runtime.surface
  function dataControl(el: HTMLInputElement & { selectedIndex?: number }) {
    const box = el.closest<HTMLElement>('.stage'),
      ctrl = el.dataset.ctrl,
      res = box?.querySelector<HTMLElement>('[data-result]'),
      v = el.value
    if (!box) return
    const root = (s: string) => box.querySelector<HTMLInputElement & {selectedIndex: number}>(s)
    switch (ctrl) {
      case 'raid':
        res!.innerHTML = runtime.equipment.raidInfo([1, 2, 3][el.selectedIndex!])
        break
      case 'mp':
        res!.innerHTML = runtime.equipment.topo(el.checked)
        root('[data-mp]')!.textContent = el.checked ? msg("Pathway B non-available | path A active") : msg("Available 2 path")
        break
      case 'dates': {
        const [a, b] = [...box.querySelectorAll<HTMLInputElement>('input')].map((e) => e.value)
        res!.textContent = !a || !b ? msg("Enter both dates") : b < a ? msg("End date precedes start date") : msg("Date range selected")
        res!.classList.toggle('badText', b < a)
        break
      }
      case 'disk-search':
        res!.textContent = runtime.equipment.diskList.filter((n) => searchMatch(n, v)).join(' | ') || msg("No match")
        break
      case 'textarea':
        res!.textContent = v.length + ' / 120'
        break
      case 'wwn':
        el.value = (
          v
            .replace(/[^0-9a-f]/gi, '')
            .toUpperCase()
            .slice(0, 16)
            .match(/.{1,2}/g) || []
        ).join(':')
        break
      case 'multi':
        res!.textContent = String(box.querySelectorAll<HTMLInputElement>('input:checked').length)
        break
      case 'bulk': {
        let count = box.querySelectorAll<HTMLInputElement>('input:checked').length
        const b = root('[data-act=bulkTag]')
        b!.disabled = !count
        b!.innerHTML = icon('tag') + `${msg("Assign a tag")} | ` + count
        break
      }
      case 'progress':
        root('.uMeter i')!.style.width = v + '%'
        res!.textContent = v + ' %'
        break
      case 'percent':
        res!.textContent = v + ' %'
        break
      case 'color':
        res!.textContent = v.toUpperCase()
        break
      case 'file':
        res!.textContent = el.files![0]?.name || msg("Select a file")
        break
      case 'valid': {
        let ok = /^[A-Za-z0-9-]{3,24}$/.test(v)
        res!.textContent = ok ? msg("Name fits") : msg("3 to 24 symbol | latin, hyphens")
        res!.classList.toggle('badText', !ok)
        el.setAttribute('aria-invalid', String(!ok))
        break
      }
      case 'filter':
        res!.innerHTML = runtime.equipment.listRows(
          runtime.equipment.volumes.filter(([l, x]) =>
            root('select')!.selectedIndex === 0 ? x > +root('input')!.value : x < +root('input')!.value,
          ),
        )
        break
      case 'column':
        box
          .querySelectorAll<HTMLElement>('tr')
          .forEach((tr) => ((tr.children[Number(el.dataset.i) + 1] as HTMLElement).hidden = !el.checked))
        break
      case 'log':
        box
          .querySelectorAll<HTMLElement>('.logBox p')
          .forEach((l) => (l.hidden = v !== msg("All") && !l.textContent.includes(v)))
        break
      case 'gauge':
        res!.innerHTML = runtime.charts.gauge(+v)
        break
      case 'threshold':
        runtime.charts.repaintPlot(root('.plot')!, { threshold: +v })
        break
      case 'panel':
        res!.innerHTML = runtime.panels.editSample(root('select')!.value, root('input[type=color]')!.value)
        root('[data-panelname]')!.textContent = root('input')!.value
        break
      case 'sample': {
        const color = root('[type=color]')!.value
        res!.style.cssText =
          'background:' +
          color +
          ';color:' +
          ink(color) +
          ';border-radius:' +
          root('[type=range]')!.value +
          'px'
        break
      }
      case 'prefs':
        if (el.files![0] && el.files![0].size < 50000)
          el.files![0]
            .text()
            .then((raw) => {
              const obj = JSON.parse(raw)
              if (
                !Object.hasOwn(styles, obj.style) ||
                !Object.hasOwn(themes, obj.theme) ||
                !Object.hasOwn(shared.density, obj.density)
              )
                throw Error()
              runtime.surface.density = obj.density
              go(obj.style, obj.theme)
              notify(msg("Profile applied"))
            })
            .catch(() => notify(msg("I couldn’t read the profile"), false))
        else notify(msg("Choose a small one JSON profile"), false)
        break
    }
  }
  listen(scope, 'input', (e) => {
    const el = e.target

    if (el.id === 'cmdText') cmdResults(el.value)
    if (el.dataset.ctrl) dataControl(el)
  })
  listen(scope, 'change', (e) => {
    let el = e.target
    if (el.dataset.ctrl === 'number')
      el.value = String(Math.min(1024, Math.max(1, Math.round(Number(el.value) || 1))))
    if (el.dataset.ctrl === 'c-density') {
      runtime.surface.density = ['compact', 'regular', 'relaxed'][el.selectedIndex!]
      scope.dataset.density = density
    }
  })
  let dragged: HTMLElement | null = null,
    grabbing: HTMLElement | null = null
  listen(scope, 'dragstart', (e) => {
    const item = e.target.closest<HTMLElement>('.movable')
    if (!item) return
    dragged = item
    e.dataTransfer!.setData('text/plain', item.innerText)
    e.dataTransfer!.effectAllowed = 'move'
    item.classList.add('lifting')
  })
  listen(scope, 'dragover', (e) => {
    const dest = e.target.closest<HTMLElement>('.movable')
    if (dest && dragged && dest.parentElement === dragged.parentElement) {
      e.preventDefault()
      dest.parentElement!.querySelectorAll<HTMLElement>('.overTile').forEach((v) => v.classList.remove('overTile'))
      dest.classList.add('overTile')
    }
  })
  listen(scope, 'drop', (e) => {
    let dest = e.target.closest<HTMLElement>('.movable')
    if (dest && dragged && dest !== dragged && dest.parentElement === dragged.parentElement) {
      e.preventDefault()
      const p = dest.parentElement,
        k = root.ownerDocument.createTextNode('')
      p!.insertBefore(k, dragged)
      p!.insertBefore(dragged, dest)
      p!.insertBefore(dest, k)
      k.remove()
    }
  })
  listen(scope, 'dragend', () => {
    scope.querySelectorAll<HTMLElement>('.lifting,.overTile').forEach((v) => v.classList.remove('lifting', 'overTile'))
    dragged = null
  })
  const resize = (el: HTMLElement, n: number) => {
    let pct = Math.min(80, Math.max(20, Math.round(n)))
    el.parentElement!.style.setProperty('--pos', pct + '%')
    el.setAttribute('aria-valuenow', String(pct))
  }
  listen(scope, 'pointerdown', (e) => {
    const el = e.target.closest<HTMLElement>('[data-resize]')
    if (el) {
      grabbing = el
      el.setPointerCapture(e.pointerId)
    }
  })
  listen(scope, 'pointermove', (e) => {
    if (grabbing) {
      let b = grabbing.parentElement!.getBoundingClientRect()
      resize(grabbing, ((e.clientX - b.left) / b.width) * 100)
    }
  })
  for (let evt of ['pointerup', 'pointercancel']) listen(scope, evt, () => (grabbing = null))
  listen(scope, 'contextmenu', (e) => {
    const box = e.target.closest<HTMLElement>('[data-id=ContextMenu]')
    if (box) {
      e.preventDefault()
      box.querySelector<HTMLButtonElement>('button')!.click()
    }
  })
  function actionMenu(n: string) {
    const labels = n === 'SplitButton' ? [msg("From the template"), msg("Clone")] : [msg("Change"), msg("Copy"), msg("Archives")]
    openDialog(
      n === 'SplitButton' ? msg("Create") : msg("Acting with the Tom"),
      labels.map((v) => btn('menuCmd', v, '', 'plain')).join(''),
    )
  }
  function runClick(el: HTMLButtonElement, e: UiEvent) {
    const a = el.dataset.act,
      n = el.closest<HTMLElement>('.stage')?.dataset.id,
      d = el.closest<HTMLElement>('.stage') || q('.showcase .stage'),
      inside = (s: string) => d?.querySelector<HTMLInputElement>(s),
      res = inside('[data-result]'),
      i = +el.dataset.index!
    const flip = () => {
      let on = el.getAttribute('aria-pressed') !== 'true'
      el.setAttribute('aria-pressed', String(on))
      return on
    }
    switch (a) {
      case 'dismiss':
        popup.close()
        break
      case 'replay':
        if (d) {
          if (products[n || d.dataset.id!]?.group === 'data') delete runtime.recordModel.recordStates[n || d.dataset.id!]
          delete runtime.inputs.controlStates[d.dataset.id!]
          for (let z of products[d.dataset.id!]?.screen?.slots || []) delete runtime.inputs.controlStates[z]
          runtime.panels.clearWidget(d)
        }
        break
      case 'sel':
      case 'sideitem':
        runtime.panels.swapPick(el)
        break
      case 'pickChip':
      case 'favorite':
        flip()
        break
      case 'create': {
        el.disabled = true
        el.setAttribute('aria-busy', 'true')
        el.innerHTML = `<i class="uSpin"></i>${msg("Waiting")}`
        break
      }
      case 'cancel':
        runtime.panels.clearWidget(d)
        notify(msg("Action cancelled"))
        break
      case 'refresh':
        notify(msg("Updated"))
        break
      case 'copyName':
        clip('db-01')
        break
      case 'more':
        actionMenu(n!)
        break
      case 'menuCmd':
        popup.close()
        if (el.textContent === msg("Copy")) clip('db-01')
        else notify(el.textContent)
        break
      case 'delTag':
        el.remove()
        break
      case 'read':
        el.innerHTML = icon('bell')
        el.setAttribute('aria-label', msg("No new developments"))
        notify(msg("No unread events"))
        break
      case 'profile':
        openDialog(
          [msg("Alexey Ilyin"), msg("Maria Koval"), msg("Denis Serov")][+el.dataset.profile!],
          txt(msg("Role"), [msg("Administrator"), msg("Engineer"), msg("Operator")][+el.dataset.profile!]),
        )
        break
      case 'reveal': {
        let inp = inside('input')
        let b = inp!.type === 'password'
        inp!.type = b ? 'text' : 'password'
        el.innerHTML = icon(b ? 'eye-off' : 'contrast')
        el.setAttribute('aria-label', b ? msg("Hide password") : msg("Show password"))
        break
      }
      case 'inc':
      case 'dec': {
        let input = inside('input')
        input!.value = String(Math.max(1, Math.min(1024, Number(input!.value) + (a === 'inc' ? 1 : -1))))
        break
      }
      case 'shell':
      case 'role':
      case 'tabitem':
        runtime.panels.swapPick(el)
        res!.innerHTML =
          a === 'role'
            ? i
              ? txt(msg("Active challenges"), '3') + txt(msg("Requests"), '12')
              : txt(msg("Active pathways"), '8 / 8') + txt(msg("Discs"), '24')
            : a === 'shell'
              ? [msg("3 pool | 24 disk"), msg("4 port | 25 Gbit/s")][i]
              : [msg("Available 12 TB"), '98 421 IOPS', msg("14:32 | Snapshot complete")][i]
        break
      case 'events':
        openDialog(msg("Notifications"), showList('Timeline'))
        break
      case 'crumb':
        el.parentElement!.innerHTML = el.textContent + ' ' + ib('replay', 'refresh', msg("Go back"))
        break
      case 'command':
        command()
        break
      case 'sort':
        d.querySelector<HTMLElement>('.scene')!.innerHTML = runtime.equipment.dataGrid(+el.dataset.col!, +el.dataset.dir! === 1 ? -1 : 1)
        break
      case 'editName': {
        const area = el.parentElement
        area!.dataset.before = res!.textContent
        area!.innerHTML =
          `<input aria-label="${msg("A new name")}" maxlength="24" value="` +
          esc(res!.textContent) +
          '">' +
          ib('saveName', 'check', msg("Save")) +
          ib('undoName', 'close', msg("Cancel"))
        area!.querySelector<HTMLInputElement>('input')!.select()
        break
      }
      case 'saveName':
      case 'undoName': {
        const v = (a === 'saveName' && inside('input')!.value.trim()) || el.parentElement!.dataset.before
        runtime.panels.clearWidget(d)
        inside('[data-result]')!.textContent = v ?? ''
        break
      }
      case 'bulkTag':
        d.querySelectorAll<HTMLInputElement>('input:checked').forEach((x) => {
          x.checked = false
          x.closest<HTMLElement>('label')!.querySelector<HTMLElement>('span')!.textContent =
            x.closest<HTMLElement>('label')!.querySelector<HTMLElement>('span')!.textContent.replace(' | PROD', '') + ' | PROD'
        })
        dataControl(inside('input')!)
        break
      case 'empty':
      case 'retry':
        d.querySelector<HTMLElement>('.scene')!.innerHTML = chip(msg("Online")) + runtime.equipment.listRows(runtime.equipment.volumes.slice(0, 2))
        break
      case 'toast':
        notify(msg("Settings updated"))
        break
      case 'hideBanner':
        d.querySelector<HTMLElement>('.scene')!.innerHTML = btn('replay', msg("Show a banner"), 'refresh', 'plain')
        break
      case 'modal':
        openDialog(
          msg("New volume"),
          `<label class="formLbl">${msg("Tom’s name")}<input required value="db-02"></label><div class="uRow">` +
            btn('dismiss', msg("Cancel"), '', 'plain') +
            btn('approve', msg("Create")) +
            '</div>',
        )
        break
      case 'confirm':
        openDialog(
          msg("Turn off the rule?"),
          `<p>${msg("Confirm the change")}.</p><div class="uRow">` +
            btn('dismiss', msg("Cancel"), '', 'plain') +
            btn('approve', msg("Turn it off"), '', 'danger') +
            '</div>',
        )
        break
      case 'approve':
        popup.close()
        notify(msg("Action confirmed"))
        break
      case 'drawer':
        openDialog(msg("Volume db-01"), runtime.equipment.hardware('Volume') + showList('Details'), true)
        break
      case 'slot': {
        const k = +el.dataset.slot!
        runtime.panels.swapPick(el)
        inside('[data-slotlabel]')!.textContent =
          `${msg("Slot")} ` + String(k).padStart(2, '0') + (k > 22 ? '' : ' | SSD')
        inside('[data-slotstat]')!.innerHTML =
          k > 22
            ? chip(msg("Empty"), 'neutral')
            : k === 8
              ? chip(msg("Attention"), 'warn')
              : k === 17
                ? chip(msg("Mistake"), 'bad')
                : chip(msg("Fixed"))
        break
      }
      case 'port':
        runtime.panels.swapPick(el)
        res!.textContent =
          'FC 0' + el.dataset.port + ' | ' + (el.dataset.port === '5' ? msg("Offline") : msg("32 Gbit/s"))
        break
      case 'pauseReplica': {
        const off = flip()
        res!.innerHTML = off ? msg("Pause") : icon('replica') + msg("42 ms")
        el.innerHTML = off ? icon('play') + msg("Continue") : icon('pause') + msg("Pause")
        break
      }
      case 'rebuild': {
        el.disabled = true
        break
      }
      case 'series': {
        let parent = el.parentElement,
          vals = parent!.querySelectorAll<HTMLButtonElement>('button')
        if (
          el.getAttribute('aria-pressed') === 'true' &&
          parent!.querySelectorAll<HTMLElement>('[aria-pressed=true]').length === 1
        )
          return
        flip()
        runtime.charts.repaintPlot(inside('.plot')!, {
          series: vals[0].ariaPressed === 'false' ? 'b' : vals[1].ariaPressed === 'false' ? 'a' : 'both',
        })
        break
      }
      case 'unzoom':
        runtime.charts.zoomStage(el)
        break
      case 'period':
        runtime.panels.swapPick(el)
        runtime.charts.repaintPlot(inside('.plot')!, { minutes: [15, 60, 360][i], start: 0, end: lastPoint })
        inside('[data-act=unzoom]')!.hidden = true
        break
      case 'width':
        el.closest<HTMLElement>('.movable')!.classList.toggle('doubleTile')
        break
      case 'movefirst': {
        const tile = el.closest<HTMLElement>('.movable')
        if (tile!.previousElementSibling) tile!.parentElement!.insertBefore(tile!, tile!.previousElementSibling)
        else tile!.parentElement!.append(tile!)
        el.focus({ preventScroll: true })
        break
      }
      case 'historyBack':
      case 'historyForward':
      case 'historyAdd': {
        let node = inside('[data-count]'),
          v = +node!.dataset.count! + (a === 'historyBack' ? -1 : 1)
        if (a === 'historyAdd') node!.dataset.total = String(v)
        node!.dataset.count = String(v)
        res!.textContent = `${msg("Panels")} | ` + v
        inside('[data-act=historyBack]')!.disabled = v === 1
        inside('[data-act=historyForward]')!.disabled = v === +node!.dataset.total!
        break
      }
      case 'prefSave':
        saveAs(asJSON({ style: S, theme: T, density }), 'preferences.json')
        break
      case 'step-next':
      case 'step-back': {
        const walk = inside('.walk'),
          step = +walk!.dataset.step!
        if (!step) walk!.dataset.pool = inside('input')!.value.trim() || 'pool-01'
        if (step === 1) walk!.dataset.drives = inside('select')!.value
        let j = step + (a === 'step-back' ? -1 : 1)
        if (j > 2) {
          notify(msg("Pool settings ready"))
          runtime.panels.clearWidget(d)
        } else {
          walk!.dataset.step = String(j)
          walk!.innerHTML = runtime.panels.stepUI(j, walk!.dataset)
        }
        break
      }
    }
  }
  listen(scope, 'click', (e) => {
    const el = e.target.closest<HTMLElement>('[data-act]')
    if (el) runClick(el as HTMLButtonElement, e)
    if (e.target as EventTarget === popup) {
      let r = popup.getBoundingClientRect()
      if (e.clientX < r.x || e.clientY < r.y || e.clientX > r.right || e.clientY > r.bottom) popup.close()
    }
  })
  listen(scope, 'keydown', (e) => {
    let x = e.target
    if (x.hasAttribute('data-shortcut') && e.key !== 'Tab') {
      e.preventDefault()
      if (e.key === 'Escape') {
        x.blur()
        return
      }
      if (!['Control', 'Alt', 'Shift', 'Meta'].includes(e.key))
        x.value = [
          e.ctrlKey ? 'Ctrl' : '',
          e.metaKey ? '⌘' : '',
          e.altKey ? 'Alt' : '',
          e.shiftKey ? 'Shift' : '',
          e.key.toUpperCase(),
        ]
          .filter(Boolean)
          .join(' + ')
      return
    }
    if (name === 'CommandPalette' && (e.ctrlKey || e.metaKey) && e.code === 'KeyK' && !drawer.open) {
      e.preventDefault()
      command()
      return
    }
    if (x.id === 'cmdText' && e.key === 'Enter') {
      e.preventDefault()
      q('#cmdList a,#cmdList button')?.click()
    }
    if (x.hasAttribute('data-resize') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      resize(x, +x.getAttribute('aria-valuenow')! + (e.key === 'ArrowRight' ? 2 : -2))
    }
    if (x.matches('[data-terminal]') && e.key === 'Enter') {
      const cmd = x.value.trim().toLowerCase()
      const out = x.closest<HTMLElement>('.scene')!.querySelector<HTMLElement>('[data-result]')
      out!.textContent =
        cmd === 'clear'
          ? ''
          : cmd === 'help'
            ? msg("status | clustering / clear | cleanse")
            : cmd === 'status'
              ? msg("Cluster | 2/2 node | online")
              : msg("Unknown team | help")
      x.value = ''
    }
    if (x.closest<HTMLElement>('[data-id=InlineEdit]') && x.matches('input') && ['Escape', 'Enter'].includes(e.key))
      x.parentElement!.querySelector<HTMLElement>('[data-act=' + (e.key === 'Escape' ? 'undoName' : 'saveName') + ']')!.click()
    if (x.matches('.plot')) {
      const { start, end } = JSON.parse(x.dataset.opt!)
      let pos = Number(x.dataset.cursor || Math.floor((start + end) / 2))
      if (e.key === 'Escape' || e.key === '-') {
        runtime.charts.zoomStage(x)
        runtime.charts.hideProbe(x)
      } else if (e.key === '+' || e.key === '=') {
        const w = Math.max(1, Math.floor((end - start) / 4))
        runtime.charts.zoomStage(x, Math.max(start, pos - w), Math.min(end, pos + w))
      } else if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault()
        runtime.charts.runProbe(x, Math.min(end, Math.max(start, pos + (e.key === 'ArrowRight' ? 1 : -1))))
      }
    }
  })
}
