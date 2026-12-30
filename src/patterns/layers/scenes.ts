import type { Runtime } from '../runtime'
import type { SceneStates, SceneFactory, SceneRenderer, SceneAction, UiEvent } from '../model'

export function createScenes(runtime: Runtime) {
  const { specName, q, notify, msg, listen, scope } = runtime.surface
  const states = {} as SceneStates,
    factories = {} as SceneFactory,
    renderers = {} as SceneRenderer,
    actions = {} as SceneAction
  function refreshLab(focus?: string) {
    const n = (runtime.surface.descriptor.story ? "workflow" : specName()) as keyof SceneStates,
      target = q('#labRoot')
    if (!target || target.dataset.id !== specName()) return
    const scrollers = [...target.querySelectorAll<HTMLElement>('.labScroll')].map((e) => [e.scrollLeft, e.scrollTop])
    target.innerHTML = renderScene(n)
    target.querySelectorAll<HTMLElement>('.labScroll').forEach((el, i) => {
      if (scrollers[i]) el.scrollTo(scrollers[i][0], scrollers[i][1])
    })
    if (focus) {
      const src = target.querySelector<HTMLButtonElement>('[data-lab="' + focus + '"]')
      if (src && !src.disabled) src.focus({ preventScroll: true })
      else {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    }
  }
  function renderScene<K extends keyof SceneStates>(key: K) {
    return renderers[key](states[key])
  }

  function applyAction<K extends keyof SceneStates>(key: K, action: string, value: string, extra: string, event: Partial<UiEvent>) {
    return actions[key](states[key], action, value, extra, event)
  }

  function reset<K extends keyof SceneStates>(key: K) {
    states[key] = factories[key]()
  }

  function doLab(key: string, e: Partial<UiEvent> = {}) {
    const [a, v, w] = key.split(':'),
      n = (runtime.surface.descriptor.story ? "workflow" : specName()) as keyof SceneStates,
      s = states[n]
    if (!s) return
    if (a === 'restore') {
      reset(n)
      notify(msg("Source data restored"))
    } else if (applyAction(n, a, v, w, e) === false) return
    refreshLab(key)
  }
  listen(scope, 'click', (e) => {
    const b = e.target.closest<HTMLElement>('[data-lab]')
    if (!b) return
    if (b.dataset.lab!.startsWith('step:')) {
      const row = b.parentElement,
        v = +row!.dataset.qty! + Number(b.dataset.lab!.split(':')[1])
      row!.dataset.qty = String(v)
      row!.querySelector<HTMLElement>('output')!.textContent = v + ` ${msg("from")} 8 ${msg("pcs")}.`
      row!.querySelector<HTMLButtonElement>('button:first-child')!.disabled = !v
      row!.querySelector<HTMLButtonElement>('button:last-child')!.disabled = v === 8
      return
    }
    doLab(b.dataset.lab!, e!)
  })
  return { factories, renderers, actions, states, refreshLab, doLab, renderScene }
}
