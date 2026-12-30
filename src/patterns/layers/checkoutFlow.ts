import type { Runtime } from '../runtime'
import { esc } from './surface'

export function createCheckoutFlow(runtime: Runtime) {
  const { msg, txt, chip, bar, listen, scope } = runtime.surface
  runtime.scenes.factories.CheckoutFlow = () => ({ qty: 1, sku: 0, delivery: 0, promo: false, step: 0, bad: false })
  runtime.scenes.renderers.CheckoutFlow = (s) => {
    const total = s.qty * [2400, 2900][s.sku],
      discount = s.promo && runtime.sections.hasPromotion ? total * runtime.sections.percent / 100 : 0,
      cost = s.delivery ? 350 : 0,
      sum = total - discount + cost
    const panel = runtime.cards.panelBox(
      msg("Outcome of order"),
      txt(`${msg("Goods")} | ` + s.qty + ` ${msg("pcs")}.`, runtime.storefront.formatPrice(total)) +
        txt(msg("Discount"), '−' + runtime.storefront.formatPrice(discount)) +
        txt(msg("Delivery"), runtime.storefront.formatPrice(cost)) +
        '<div class="ruleL"></div>' +
        txt(msg("Payment"), runtime.storefront.formatPrice(sum)) +
        (s.step ? '' : runtime.cards.act('order', msg("Place an order"), 'receipt', '')),
    )
    if (s.step)
      return `<div class="labSplit">${runtime.cards.panelBox(msg("Order"), chip(['', msg("Copy that"), msg("Assembled"), s.delivery ? msg("The courier") : msg("Point of issue"), msg("Got it")][s.step]) + bar(s.step * 25) + txt(msg("Goods"), 'DAC | ' + (s.sku + 1) + ` ${msg("m")}`) + txt(msg("Method"), s.delivery ? msg("Courier") : msg("Pickup")) + runtime.cards.act(s.step === 4 ? 'again' : 'next', s.step === 4 ? msg("New order") : msg("Next stage"), 'right', ''))}${panel}</div>`
    return `<div class="labSplit">${runtime.cards.panelBox(msg("Cable DAC"), runtime.sections.productFigure('cable', msg("10 Gbit/s")) + runtime.cards.rowGroup(runtime.cards.act('sku:0', msg("1 m"), '', !s.sku ? '' : 'plain'), runtime.cards.act('sku:1', msg("2 m"), '', s.sku ? '' : 'plain'), runtime.cards.act('sku:2', msg("3 m | no"), '', 'plain', true)) + runtime.cards.spacedRow(runtime.storefront.formatPrice([2400, 2900][s.sku]), runtime.cards.rowGroup(runtime.cards.act('decr', msg("Remove"), 'minus', 'plain', s.qty === 1), s.qty + ` ${msg("pcs")}.`, runtime.cards.act('incr', msg("Add"), 'plus', 'plain', s.qty === 8))) + '<div class="ruleL"></div>' + runtime.cards.sceneTabs('delivery', [msg("Pickup"), msg("Courier")], s.delivery) + (s.delivery ? msg("Tomorrow | 12:00 / 16:00") : msg("Item №03 | Forest, 12 | 10:00 to 21:00")))}<div class="labStack">${runtime.cards.panelBox(msg("Promo code"), s.promo && runtime.sections.hasPromotion ? runtime.cards.spacedRow(chip(esc(runtime.sections.code) + ' | ' + runtime.sections.percent + ' %'), runtime.cards.act('uncode', msg("Remove"))) : `<form class="formD" id="codeD"><input placeholder="${msg("Promo code")}" aria-label="${msg("Enter the code")}" required maxlength="24"><button class="uBtn plain">${msg("Apply")}</button></form>${s.bad ? chip(msg("No code found"), 'warn') : ''}`)}${panel}</div></div>`
  }
  runtime.scenes.actions.CheckoutFlow = (s, a, v) => {
    if (a === 'delivery' || a === 'sku') s[a] = +v
    if (a === 'decr' || a === 'incr') s.qty = Math.min(8, Math.max(1, s.qty + (a === 'decr' ? -1 : 1)))
    if (a === 'uncode') s.promo = false
    if (a === 'order' || a === 'next') s.step = Math.min(4, s.step + 1)
    if (a === 'again') runtime.scenes.states.CheckoutFlow = runtime.scenes.factories.CheckoutFlow()
  }
  listen(scope, 'submit', (e) => {
    if (e.target.id !== 'codeD') return
    e.preventDefault()
    const s = runtime.scenes.states.CheckoutFlow
    s.promo = runtime.sections.matchesCode(e.target.querySelector<HTMLInputElement>('input')!.value)
    s.bad = !s.promo
    runtime.scenes.refreshLab()
  })
}
