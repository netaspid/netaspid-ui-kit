import type { Runtime } from '../runtime'

export function createSceneEvents(runtime: Runtime) {
  const { listen, scope, notify, msg, q, root, popup, drawer, specName } = runtime.surface
  listen(scope, 'change', async (e) => {
    const el = e.target,
      s = runtime.scenes.states.WorkspaceStudio
    if (el.dataset.prof) {
      const k = el.dataset.prof,
        p = runtime.boards.cloneState(s)
      p.items[p.id][k] =
        el.type === 'checkbox' ? el.checked : ['height', 'size', 'radius'].includes(k) ? +el.value : el.value
      if (runtime.workspaceStudio.okProfile(p)) runtime.scenes.states.WorkspaceStudio = p
      else notify(msg("Incorrect value"), false)
      runtime.scenes.refreshLab()
    }
    if (el.id === 'profFile' && el.files![0]) {
      try {
        if (el.files![0].size > 16000) throw Error()
        const v = JSON.parse(await el.files![0].text())
        if (!runtime.workspaceStudio.okProfile(v)) throw Error()
        runtime.scenes.states.WorkspaceStudio = {
          id: v.id,
          items: v.items.map((p: Record<string, unknown>) =>
            Object.fromEntries(Object.keys(runtime.dashboardStudio.profileDefault().items[0]).map((k) => [k, p[k]])),
          ),
        }
        runtime.scenes.refreshLab()
        notify(msg("Profiles uploaded"))
      } catch {
        notify(msg("Incorrect profile file"), false)
        el.value = ''
      }
    }
  })
  listen(scope, 'input', (e) => {
    if (e.target.id === 'noteL') {
      const s = runtime.scenes.states.DocumentReview
      s.drafts[s.id] = e.target.value
    }
    if (e.target.hasAttribute('data-lab-range')) {
      const s = runtime.scenes.states.IncidentReview
      s.point = +e.target.value
      const outer = q('#labRoot'),
        fragment = root.ownerDocument.createElement('div')
      fragment.innerHTML = runtime.scenes.renderers.IncidentReview(s)
      const newer = fragment.querySelectorAll<HTMLElement>('.labBox'),
        old = outer.querySelectorAll<HTMLElement>('.labBox')
      old[0].querySelector<HTMLElement>('.statList')!.replaceWith(newer[0].querySelector<HTMLElement>('.statList')!)
      old[0].querySelector<HTMLElement>('.uGraph')!.replaceWith(newer[0].querySelector<HTMLElement>('.uGraph')!)
      old[1].replaceWith(newer[1])
      outer.firstElementChild!.replaceWith(fragment.firstElementChild!)
    }
  })
  let draggedTask: string | null | undefined = null,
    swipe: [number, number, string | undefined, number] | null = null
  listen(scope, 'dragstart', (e) => {
    const el = e.target.closest<HTMLElement>('[data-move]')
    if (el) {
      draggedTask = el.dataset.move
      e.dataTransfer!.setData('text/plain', draggedTask!)
      el.classList.add('movingL')
    }
  })
  listen(scope, 'dragover', (e) => {
    const el = e.target.closest<HTMLElement>('[data-dest]')
    if (el && draggedTask != null) {
      e.preventDefault()
      scope.querySelectorAll<HTMLElement>('.dropL').forEach((n) => n.classList.remove('dropL'))
      el.classList.add('dropL')
    }
  })
  function clearDrag() {
    draggedTask = null
    scope.querySelectorAll<HTMLElement>('.dropL,.movingL').forEach((n) => n.classList.remove('dropL', 'movingL'))
  }
  listen(scope, 'drop', (e) => {
    const el = e.target.closest<HTMLElement>('[data-dest]')
    if (el && draggedTask != null) {
      e.preventDefault()
      runtime.scenes.doLab('move:' + draggedTask + ':' + el.dataset.dest)
      clearDrag()
    }
  })
  listen(scope, 'dragend', clearDrag)
  listen(
    scope,
    'touchstart',
    (e) => {
      let el = e.target.closest<HTMLElement>('.queueL [data-move]')
      swipe = el
        ? [e.touches[0].clientX, e.touches[0].clientY, el.dataset.move, +el.parentElement!.dataset.dest!]
        : null
    },
    { passive: true },
  )
  listen(
    scope,
    'touchend',
    (e) => {
      if (!swipe) return
      let [x, y, v, w] = swipe,
        dx = e.changedTouches[0].clientX - x
      swipe = null
      if (Math.abs(dx) > 60 && Math.abs(e.changedTouches[0].clientY - y) < 36)
        runtime.scenes.doLab('move:' + v + ':' + (w + Math.sign(dx)))
    },
    { passive: true },
  )
  listen(scope, 'keydown', (e) => {
    if (e.target.id === 'profKeys') {
      const s = runtime.scenes.states.WorkspaceStudio
      s.items[s.id].keys = e.target.value
      return
    }
    if (!q('#labRoot') || popup.open || drawer.open || e.target.matches('input,textarea,select')) return
    const n = specName()
    if (['DashboardStudio', 'ServiceBoard'].includes(n) && (e.ctrlKey || e.metaKey) && e.code === 'KeyZ') {
      e.preventDefault()
      runtime.scenes.doLab(e.shiftKey ? 'redo' : 'undo')
    }
    if (n === 'EquipmentMap' && e.target.closest<HTMLElement>('.chassisL') && e.key.startsWith('Arrow')) {
      e.preventDefault()
      let col = getComputedStyle(q('.chassisL')).gridTemplateColumns.split(' ').length
      const j =
        +e.target.dataset.lab!.split(':')[1] +
        ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -col, ArrowDown: col }[e.key] || 0)
      if (j >= 0 && j < 24) runtime.scenes.doLab('slot:' + j)
    }
  })
}
