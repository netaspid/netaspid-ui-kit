import type { Runtime } from '../runtime'
import { icon } from './surface'

export function createStorefront(runtime: Runtime) {
  const { msg, locale, drawAll, txt, saveAs, asJSON } = runtime.surface
  const productsForSale: [string, string, number, number, number][] = [
    [msg("Cable DAC"), 'cable', 2400, 12, 1],
    [msg("Module SFP"), 'fibre', 4200, 3, 1],
    [msg("Storage"), 'ssd', 7650, 2, 2],
    [msg("Tape 2U"), 'drive', 1800, 0, 2],
    [msg("Patch cord"), 'port', 480, 25, 1],
    [msg("Chassis"), 'rack', 15600, 1, 2],
  ]
  const formatPrice = (v: number) => v.toLocaleString(locale) + ' ₽'
  runtime.scenes.factories.Storefront = () => ({ type: 0, cart: [1, 0, 0, 0, 0, 0] })
  runtime.scenes.renderers.Storefront = (s) => {
    const total = s.cart.reduce((a, b, i) => a + b * productsForSale[i][2], 0)
    const goods = drawAll(productsForSale, ([name, ic, price, count, k], i) =>
      s.type && k !== s.type
        ? ''
        : `<article class="goodsL"><div>${icon(ic)}</div>${runtime.cards.spacedRow('<b>' + name + '</b>', '<small>' + count + ` ${msg("pcs")}.</small>`)}${runtime.cards.spacedRow(formatPrice(price), runtime.cards.act('add:' + i, '', 'plus', 'tiny', count <= s.cart[i], `aria-label="${msg("Add")} ${name}"`))}</article>`,
    )
    const cart = drawAll(s.cart, (q, i) =>
      !q
        ? ''
        : `<div class="labStack">${txt(productsForSale[i][0], formatPrice(q * productsForSale[i][2]))}${runtime.cards.rowGroup(runtime.cards.act('subtract:' + i, '', 'minus', 'plain tiny', false, `aria-label="${msg("Remove")} ${productsForSale[i][0]}"`), q + ` ${msg("pcs")}.`, runtime.cards.act('add:' + i, '', 'plus', 'plain tiny', q >= productsForSale[i][3], `aria-label="${msg("More")} ${productsForSale[i][0]}"`))}</div>`,
    )
    return (
      runtime.cards.sceneTabs('type', [msg("All | 6"), msg("Network | 3"), msg("Storage | 3")], s.type) +
      `<div class="labSplit wideL"><div class="goodsGrid">${goods}</div>${runtime.cards.panelBox(msg("My kit"), (cart || msg("Select the goods")) + '<div class="ruleL"></div>' + txt(msg("Total"), formatPrice(total)) + runtime.cards.act('download', msg("Download the lineup"), 'download', '', !total), icon('cart'))}</div>`
    )
  }
  runtime.scenes.actions.Storefront = (s, a, v) => {
    if (a === 'type') s.type = +v
    if (a === 'add' && s.cart[+v] < productsForSale[+v][3]) s.cart[+v]++
    if (a === 'subtract' && s.cart[+v]) s.cart[+v]--
    if (a === 'download') {
      saveAs(
        asJSON({
          currency: 'RUB',
          items: productsForSale.map(([name, _, price], i) => ({ name, price, qty: s.cart[i] })).filter((g) => g.qty),
        }),
        'kit.json',
      )
      return false
    }
  }
  return { formatPrice }
}
