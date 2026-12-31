import { Button } from '../base/actions/Button'
import { ColorPicker } from '../base/fields/ColorPicker'
import { Input } from '../base/fields/Input'
import { HistoryButtons } from '../controls/HistoryButtons'
import { useLocale } from '../locale/useLocale'
import type { DashboardStudioProps } from './types'
import { useDashboardStudio } from './useDashboardStudio'

export function DashboardStudio(props: DashboardStudioProps) {
  const { label, renderPanel, onExport } = props
  const {
    h,
    draft,
    set,
    panels,
    invalid,
    periods,
    minutes,
    move,
    onKeyDown,
    changeMinutes,
    exportDashboard,
    dragStart,
    dragOver,
    drop,
    editTitle,
    editColor,
    saveDraft,
    toggleVisibility,
    toggleWidth,
    toggleHeight,
  } = useDashboardStudio(props)
  const { translate: t, locale } = useLocale()
  if (invalid) return <span role="alert">{t('Invalid dashboard layout')}</span>
  return (
    <section className="ns-panel" aria-label={label} onKeyDown={onKeyDown}>
      <strong>{label}</strong>
      <div className="ns-row">
        <label>
          {t('Period')}{' '}
          <select value={minutes} disabled={!!draft} onChange={changeMinutes}>
            {periods.map((m) => (
              <option key={m} value={m}>
                {m.toLocaleString(locale)} {t('min')}
              </option>
            ))}
          </select>
        </label>
        <HistoryButtons history={h} disabled={!!draft} />
        {onExport && (
          <Button disabled={!!draft} onClick={exportDashboard}>
            {t('Export')}
          </Button>
        )}
      </div>
      {!panels.length && t('No panels')}
      <div className="ns-grid">
        {panels.map((panel, i) => (
          <article
            key={panel.id}
            aria-label={panel.title}
            className="ns-panel"
            style={{
              gridColumn: panel.wide ? '1 / -1' : undefined,
              minHeight: panel.tall && !panel.hidden ? '20rem' : undefined,
              borderTopColor: panel.color,
              borderTopWidth: 4,
            }}
            draggable={!draft}
            onDragStart={dragStart(panel)}
            onDragOver={dragOver}
            onDrop={drop(i)}
          >
            <h3>{panel.title}</h3>
            {!panel.hidden && renderPanel(panel, minutes)}
            {draft?.id === panel.id ? (
              <fieldset className="ns-stack">
                <legend>{t('Edit')}</legend>
                <Input label={t('Title')} maxLength={64} value={draft.title} onChange={editTitle} />
                <ColorPicker label={t('Accent')} value={draft.color ?? '#145bfa'} onChange={editColor} />
                <div className="ns-row">
                  <Button disabled={!draft.title.trim()} onClick={saveDraft}>
                    {t('Save')}
                  </Button>
                  <Button variant="secondary" onClick={() => set(undefined)}>
                    {t('Cancel')}
                  </Button>
                </div>
              </fieldset>
            ) : (
              <div className="ns-row">
                <Button variant="secondary" disabled={!!draft || i === 0} onClick={() => move(i, i - 1)}>
                  {t('Move up')}
                </Button>
                <Button
                  variant="secondary"
                  disabled={!!draft || i === panels.length - 1}
                  onClick={() => move(i, i + 1)}
                >
                  {t('Move down')}
                </Button>
                <Button variant="secondary" disabled={!!draft} onClick={() => set(panel)}>
                  {t('Edit')}
                </Button>
                <Button variant="secondary" disabled={!!draft} onClick={() => toggleVisibility(panel)}>
                  {t(panel.hidden ? 'Show' : 'Hide')}
                </Button>
                <Button
                  variant="secondary"
                  disabled={!!draft || panel.hidden}
                  aria-pressed={!!panel.wide}
                  onClick={() => toggleWidth(panel)}
                >
                  {t('Wide')}
                </Button>
                <Button
                  variant="secondary"
                  disabled={!!draft || panel.hidden}
                  aria-pressed={!!panel.tall}
                  onClick={() => toggleHeight(panel)}
                >
                  {t('Tall')}
                </Button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
