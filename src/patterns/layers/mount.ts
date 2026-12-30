import type { Runtime } from '../runtime'
import { safeState } from './surface'
import type { SceneStates } from '../model'

export function createMount(runtime: Runtime) {
  const { name, props, descriptor, content, live, listen, scope, events, controller, timers, root } = runtime.surface
  const sceneName = (descriptor.story ? "workflow" : name) as keyof SceneStates
  const profile = descriptor.story
  if (profile) {
    runtime.scenes.factories.workflow = () => runtime.workflows.createWorkflowState(profile)
    runtime.scenes.renderers.workflow = (s) => runtime.workflows.renderWorkflow(profile, s)
    runtime.scenes.actions.workflow = (s, a, v) => runtime.workflows.applyWorkflowAction(profile, s, a, v)
  }

  const initial = safeState(props.initialState ?? {}) as Record<string, unknown>
  if (props.rows && new Set(props.rows.map((row) => row.id)).size !== props.rows.length)
    throw new Error('Grid records require unique identifiers')
  const isScene = descriptor.group === 'scenarios'
  if (isScene) {
    Object.assign(runtime.scenes.states, { [sceneName]: Object.assign(runtime.scenes.factories[sceneName](), initial) })
  } else if (descriptor.recipe) {
    runtime.inputs.controlStates[name] = Object.assign(runtime.inputs.createControlState(), initial)
  } else if (descriptor.group === 'data') {
    const grid = Object.assign(runtime.recordModel.createGridState(name), initial)
    if (props.initialState?.selectedIds && Array.isArray(props.initialState.selectedIds)) {
      const selected = new Set(props.initialState.selectedIds)
      grid.sel = (props.rows ?? []).flatMap((row, index) => selected.has(row.id) ? [index] : [])
    }
    if (typeof props.initialState?.activeId === 'string') {
      const index = props.rows?.findIndex(row => row.id === props.initialState?.activeId)
      if (index !== undefined && index >= 0) grid.id = index
    }
    runtime.recordModel.recordStates[name] = grid
  }
  function renderResults() {
    content.innerHTML = isScene
      ? '<div class="labRoot" id="labRoot" data-id="' + name + '">' + runtime.render(runtime, name, true) + '</div>'
      : live(name, true)
    runtime.panels.initializeControls()
  }
  function readState(): Record<string, unknown> {
    if (name === 'PromoCode') return { ...runtime.sections.couponState }
    if (name === 'LeadForm') return { ...runtime.sections.leadState }
    const current = runtime.scenes.states[sceneName] ?? runtime.inputs.controlStates[name]
      ?? runtime.recordModel.recordStates[name] ?? initial
    const state: Record<string, unknown> = { ...structuredClone(current) }
    if (runtime.recordModel.recordStates[name]) {
      state.selectedIds = runtime.recordModel.recordStates[name].sel.map((index) => props.rows?.[index]?.id).filter((id) => id !== undefined)
      state.activeId = props.rows?.[runtime.recordModel.recordStates[name].id]?.id
    }
    return state
  }

  listen(scope, 'click', (event) => {
    const target = event.target.closest<HTMLButtonElement>('button, a, [data-ra], [data-lab], [data-act]')
    if (!target) return
    const action = target.dataset.act ?? target.dataset.ra ?? target.dataset.lab ?? target.dataset.local
    if (action) events.current.onAction?.(action)
    if (target.matches('a[href^="#"]')) {
      event.preventDefault()
      events.current.onNavigate?.(target.getAttribute('href')!.slice(1))
    }
    events.current.onChange?.(readState())
  })
  for (const type of ['change', 'input', 'fieldpick', 'submit']) {
    listen(scope, type, () => events.current.onChange?.(readState()))
  }
  return {
    renderResults,
    readState,
    dispose() {
      controller.abort()
      for (const timer of timers) window.clearTimeout(timer)
      root.replaceChildren()
    },
  }
}
