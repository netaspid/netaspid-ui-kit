import type { Runtime } from '../runtime'
import { esc } from './surface'

export function createKnowledgeSite(runtime: Runtime) {
  const { range, searchMatch, txt, msg, bar, drawAll } = runtime.surface
  runtime.scenes.factories.KnowledgeSite = () => ({ id: null, filter: 0, query: '', saved: [], section: 0 })
  runtime.scenes.renderers.KnowledgeSite = (s) => {
    const current = runtime.alertConsole.articles[s.id!],
      ids = range(3).filter(
        (i) =>
          (!s.filter || s.saved.includes(i)) && searchMatch(runtime.alertConsole.articles[i][0] + ' ' + runtime.alertConsole.articles[i][2], s.query),
      )
    const content = current
      ? `<div class="storyD">${runtime.cards.panelBox(current[0], txt(current[2], `${msg("Part part")} ` + (1 + s.section) + ` ${msg("from")} 3`) + bar(((1 + s.section) * 100) / 3) + runtime.cards.sceneTabs('part', [msg("Introduction"), msg("Method"), msg("Conclusion")], s.section) + '<p>' + current[s.section + 3] + '</p>' + runtime.cards.rowGroup(runtime.cards.act('backD', msg("To the articles"), 'left'), runtime.cards.act('saveD', s.saved.includes(s.id!) ? msg("Remove from bookmarks") : msg("Bookmarked"), 'bookmark', '')))}</div>`
      : `<form id="siteFormD" class="formD"><input type="search" aria-label="${msg("Search for publications")}" value="${esc(s.query)}" placeholder="${msg("Search by magazine")}"><button class="uBtn">${msg("Find it")}</button>${runtime.cards.act('clearD', msg("Clean up"))}</form><div class="goodsGrid">${drawAll(ids, (i) => runtime.cards.panelBox('', runtime.sections.productFigure(runtime.alertConsole.articles[i][1]) + runtime.cards.spacedRow(runtime.alertConsole.articles[i][2], `<small>1 ${msg("min")}</small>`) + '<h3>' + runtime.alertConsole.articles[i][0] + '</h3>' + runtime.cards.act('read:' + i, msg("Read"), 'right', ''))) || msg("There’s nothing in this section yet.")}</div>`
    return runtime.cards.panelBox(
      '',
      runtime.cards.spacedRow(runtime.sections.logo(), runtime.cards.sceneTabs('filter', [msg("Journal"), `${msg("Bookmarks")} | ` + s.saved.length], s.filter)) +
        '<div class="ruleL"></div>' +
        content +
        '<div class="ruleL"></div>' +
        runtime.cards.spacedRow(msg("© North | 2026"), 'hello@example.org'),
    )
  }
  runtime.scenes.actions.KnowledgeSite = (s, a, v) => {
    if (a === 'part') s.section = +v
    if (a === 'read') {
      s.id = +v
      s.section = 0
    }
    if (a === 'backD' || a === 'filter') s.id = null
    if (a === 'filter') s.filter = +v
    if (a === 'clearD') {
      s.query = ''
      s.filter = 0
    }
    if (a === 'saveD')
      s.saved = s.saved.includes(s.id!) ? s.saved.filter((k) => k !== s.id) : [...s.saved, s.id!]
  }
  const planNames = [msg("Basic"), msg("Team"), msg("Studio")]
  return { planNames }
}
