import type { Runtime } from '../runtime'
import { esc, icon } from './surface'

export function createDocumentReview(runtime: Runtime) {
  const { msg, chip, drawAll, q, notify } = runtime.surface
  runtime.scenes.factories.DocumentReview = () => ({
    id: 1,
    done: [true, false, false],
    notes: [[msg("Time agreed.")], [msg("Clarify, are the weekends considered?.")], [msg("Add dispatcher contact.")]],
    approved: false,
    drafts: ['', '', ''],
  })
  runtime.scenes.renderers.DocumentReview = (s) => {
    const i = s.id,
      count = s.done.filter((v) => !v).length
    return (
      runtime.cards.spacedRow(
        runtime.cards.rowGroup(
          chip(msg("Editorial 3"), 'neutral', 'article'),
          s.approved ? chip(msg("Agreed")) : chip(`${msg("Open")} | ` + count, 'warn'),
        ),
        runtime.cards.act('approveL', msg("Agree"), 'approval', '', !!count || s.approved),
      ) +
      `<div class="labSplit">${runtime.cards.panelBox(
        msg("Conditions of delivery"),
        drawAll(runtime.pipelineMonitor.sections, (p, k) =>
          runtime.cards.toggleAction(
            'section:' + k,
            runtime.cards.spacedRow(
              '<b>' + [msg("01. Assembly"), msg("02. Deadline"), msg("03. Address")][k] + '</b>',
              icon(s.done[k] ? 'check' : 'comment'),
            ) + p,
            s.id === k,
            'docL',
          ),
        ),
      )}${runtime.cards.panelBox(`${msg("Discussion")} | ` + (i + 1), drawAll(s.notes[i], (t, j) => `<div class="labQuote"><small>${j ? msg("You") : msg("Anna")}</small><div>${esc(t)}</div></div>`) + `<textarea id="noteL" rows="3" maxlength="400" placeholder="${msg("Answer the comment")}" aria-label="${msg("Commentary")}" ${s.approved ? 'disabled' : ''}>${esc(s.drafts[i])}</textarea>` + runtime.cards.rowGroup(runtime.cards.act('resolve', s.done[i] ? msg("Reopen") : msg("Resolved"), 'check', 'plain', s.approved), runtime.cards.act('post', msg("Answer"), 'comment', '', s.approved)), s.done[i] ? chip(msg("Resolved")) : chip(msg("Open"), 'warn'))}</div>`
    )
  }
  runtime.scenes.actions.DocumentReview = (s, a, v) => {
    if (a === 'section') s.id = +v
    if (s.approved) return
    if (a === 'post') {
      const str = q<HTMLTextAreaElement>('#noteL').value.trim()
      if (!str) {
        notify(msg("Enter the comment"), false)
        return false
      }
      s.notes[s.id].push(str)
      s.drafts[s.id] = ''
      s.done[s.id] = false
    }
    if (a === 'resolve') s.done[s.id] = !s.done[s.id]
    if (a === 'approveL' && s.done.every(Boolean)) s.approved = true
  }
}
