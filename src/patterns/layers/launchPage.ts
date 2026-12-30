import type { Runtime } from '../runtime'
import { icon } from './surface'

export function createLaunchPage(runtime: Runtime) {
  const { msg, base, drawAll, chip, q, listen, scope } = runtime.surface
  runtime.scenes.factories.LaunchPage = () => ({ plan: 1, cycle: 0, submitted: false })
  runtime.scenes.renderers.LaunchPage = (s) =>
    `<div class="launchPage">${runtime.cards.spacedRow(runtime.cards.rowGroup(icon('cloud'), `<b>${msg("The cloud")}</b>`), runtime.cards.act('pricing', msg("Tariffs"), 'down', 'ghost'))}<div class="heroD"><div><h2>${msg("One seat for the whole team")}</h2><p>${msg("Store files")}, ${msg("discuss the changes and go back to previous versions")}.</p>${runtime.cards.act('pricing', msg("Select a tariff"), 'down', '')}</div>${base.art}</div>${runtime.sections.benefits()}${runtime.cards.spacedRow(`<h3 id="plansD" tabindex="-1">${msg("Tariffs")}</h3>`, runtime.cards.sceneTabs('cycle', [msg("A month"), msg("Year | 2 month-end")], s.cycle))}<div class="plansD">${drawAll(runtime.knowledgeSite.planNames, (v, k) => runtime.cards.toggleAction('plan:' + k, `<b>${v}</b><strong>${runtime.storefront.formatPrice([190, 990, 2490][k] * (s.cycle ? 10 : 1))}</strong><span>${msg("behind")} ${s.cycle ? msg("year") : msg("month")}</span><small>${[msg("1 place | 100 GB"), msg("10 place | 1 TB"), msg("30 place | 5 TB")][k]}</small>`, k === s.plan, 'planD'))}</div>${runtime.cards.panelBox(`${msg("Request")} | ` + runtime.knowledgeSite.planNames[s.plan], s.submitted ? chip(msg("Applications have been filled in.")) : `<form id="salesFormD" class="formD"><input type="email" placeholder="name@example.org" aria-label="${msg("Working post office")}" required><button class="uBtn">${msg("Check the application")}</button></form>`)}${runtime.sections.faq()}</div>`
  runtime.scenes.actions.LaunchPage = (s, a, v) => {
    if (a === 'pricing') {
      q('#plansD').scrollIntoView({ block: 'center' })
      q('#plansD').focus({ preventScroll: true })
      return false
    }
    if (a === 'plan' || a === 'cycle') {
      s[a] = +v
      s.submitted = false
      if (a === 'plan') requestAnimationFrame(() => q('#salesFormD input')?.focus())
    }
  }
  listen(scope, 'submit', (e) => {
    if (e.target.id === 'siteFormD') {
      e.preventDefault()
      runtime.scenes.states.KnowledgeSite.query = e.target.querySelector<HTMLInputElement>('input')!.value
      runtime.scenes.refreshLab()
    }
    if (e.target.id === 'salesFormD') {
      e.preventDefault()
      runtime.scenes.states.LaunchPage.email = e.target.querySelector<HTMLInputElement>('input')!.value.trim()
      runtime.scenes.states.LaunchPage.submitted = true
      runtime.scenes.refreshLab()
    }
  })
}
