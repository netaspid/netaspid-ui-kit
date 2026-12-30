import type { Runtime } from '../runtime'
import { pick } from './surface'

export function createSceneHelpers(runtime: Runtime) {
  const { listen, scope, openDialog, msg, popup } = runtime.surface
  listen(scope, 'click', (e) => {
    const tr = e.target.closest<HTMLElement>('#labRoot tr')
    if (!tr || e.target.closest<HTMLInputElement>('button,a,input,select')) return
    const hit = tr.querySelector<HTMLElement>('.pickL')
    if (hit) runtime.scenes.doLab(hit.dataset.lab!, e!)
  })
  listen(scope, 'contextmenu', (e) => {
    const tr = e.target.closest<HTMLElement>('[data-id="ObjectExplorer"] tr')
    const item = tr?.querySelector<HTMLElement>('[data-lab^="pick:"]')
    if (!item) return
    e.preventDefault()
    const s = runtime.scenes.states.ObjectExplorer,
      i = +item.dataset.lab!.split(':')[1]
    s.id = i
    s.view = 0
    runtime.scenes.refreshLab()
    openDialog(
      s.pools[i].name,
      runtime.cards.rowGroup(...[msg("Summary"), msg("Tom"), 'IOPS', msg("Events"), msg("Properties")].map((m, k) => runtime.cards.act('tab:' + k, m))),
      false,
    )
  })
  listen(scope, 'click', (e) => {
    if (e.target.closest<HTMLElement>('#uiDialog [data-lab^="tab:"]')) popup.close()
  })
}
