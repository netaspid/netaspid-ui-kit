import type { Runtime } from '../runtime'
import type { History } from '../model'
import { esc, icon } from './surface'

export function createSalesDesk(runtime: Runtime) {
  const { msg, txt, drawAll, chip, openDialog, q, popup } = runtime.surface
  runtime.scenes.factories.SalesDesk = () => ({
    id: 0,
    deals: [msg("Quartz"), msg("Form"), msg("Clover"), msg("Vega")].map((name, i) => ({
      name,
      amount: [420000, 130000, 97000, 361000][i],
      stage: [1, 0, 1, 2][i],
      contact: [msg("Irina Volkova"), msg("Oleg Mironov"), msg("Anna Kotova"), msg("Ilya Serov")][i],
      next: '',
      events: [msg("Incoming application | website")],
    })),
  })
  runtime.scenes.renderers.SalesDesk = (s) => {
    const p = s.deals[s.id],
      open = s.deals.filter((x) => x.stage < 3),
      counts = runtime.desktopShell.salesStages.map((_, i) => s.deals.filter((x) => x.stage >= i).length)
    return (
      runtime.cards.statistics(
        runtime.cards.cell(msg("Open trades"), open.length, `${msg("From")} ` + s.deals.length, 'handshake'),
        runtime.cards.cell(msg("At work"), runtime.storefront.formatPrice(open.reduce((a, b) => a + b.amount, 0)), msg("Amount open")),
        runtime.cards.cell(msg("Completed"), counts[3], msg("Deals")),
      ) +
      `<div class="labSplit">${runtime.cards.panelBox(
        msg("Sales department"),
        runtime.objectExplorer.scrollableTable(
          [msg("Company"), msg("Phase"), msg("Sum")],
          s.deals.map((d, i) => [
            runtime.cards.toggleAction('deal:' + i, d.name, i === s.id, 'pickL'),
            runtime.desktopShell.salesStages[d.stage],
            runtime.storefront.formatPrice(d.amount),
          ]),
        ) +
          `<b>${msg("Reached the stage")}</b>` +
          runtime.sections.funnel(runtime.desktopShell.salesStages, counts),
      )}${runtime.cards.panelBox(p.name, txt(runtime.cards.rowGroup(icon('user'), p.contact), runtime.storefront.formatPrice(p.amount)) + runtime.cards.sceneTabs('stage', runtime.desktopShell.salesStages, p.stage) + `<div class="labQuote">${esc(p.next || msg("New contact not scheduled"))}</div>` + runtime.cards.rowGroup(runtime.cards.act('contact', msg("Next contact"), 'event', '', p.stage === 3), runtime.cards.act('done', msg("Completed"), 'check', 'plain', !p.next)) + `<div class="ruleL"></div><b>${msg("History")}</b>` + drawAll(p.events, (m, i) => txt('#' + runtime.cards.num2(p.events.length - i), esc(m))), chip(runtime.desktopShell.salesStages[p.stage], 'neutral'))}</div>`
    )
  }
  runtime.scenes.actions.SalesDesk = (s, a, v) => {
    const d = s.deals[s.id]
    if (a === 'deal') s.id = +v
    if (a === 'stage' && d.stage !== +v) {
      d.stage = +v
      d.events.unshift(`${msg("Phase")} | ` + runtime.desktopShell.salesStages[d.stage])
      if (d.stage === 3) d.next = ''
    }
    if (a === 'contact') {
      openDialog(
        msg("Next contact"),
        `<div class="labStack"><label>${msg("Type")}<select id="followType"><option>${msg("Call")}</option><option>${msg("Letter")}</option><option>${msg("Presentation")}</option></select></label><label>${msg("Date and time")}<input type="datetime-local" value="2027-01-12T11:00" id="followDate" required></label>${runtime.cards.act('addContact', msg("Schedule"), 'check', '')}</div>`,
      )
      return false
    }
    if (a === 'addContact') {
      if (!q<HTMLInputElement>('#followDate').reportValidity()) return false
      d.next = q<HTMLInputElement>('#followType').value + ' | ' + q<HTMLInputElement>('#followDate').value.replace('T', ' ')
      d.events.unshift(`${msg("Plan")} | ` + d.next)
      popup.close()
    }
    if (a === 'done' && d.next) {
      d.events.unshift(`${msg("Completed")} | ` + d.next)
      d.next = ''
    }
  }
}
