import { Button } from '../base/actions/Button'
import { ColorPicker } from '../base/fields/ColorPicker'
import { FileUpload } from '../base/fields/FileUpload'
import { Input } from '../base/fields/Input'
import { HistoryButtons } from '../controls/HistoryButtons'
import { useLocale } from '../locale/useLocale'
import type { PanelEditorProps, PreferencesIOProps } from './types'
import { usePanelEditor, usePreferencesIO } from './usePreferences'

export function PanelEditor(props: PanelEditorProps) {
  const { label } = props
  const { h, draft, set, current, editTitle, editColor, save } = usePanelEditor(props)
  const { translate: t } = useLocale()
  return (
    <fieldset className="ns-panel">
      <legend>{label}</legend>
      <Input label={t('Title')} value={current.title} onChange={editTitle} />
      <ColorPicker label={t('Accent')} value={current.color} onChange={editColor} />
      <strong style={{ borderInlineStart: '6px solid ' + current.color, paddingInlineStart: 8 }}>
        {current.title}
      </strong>
      <div className="ns-row">
        <Button disabled={!draft} onClick={save}>
          {t('Save')}
        </Button>
        <Button variant="secondary" disabled={!draft} onClick={() => set(undefined)}>
          {t('Cancel')}
        </Button>
        <HistoryButtons history={h} disabled={!!draft} variant="secondary" />
      </div>
    </fieldset>
  )
}

export function PreferencesIO(props: PreferencesIOProps) {
  const { value } = props
  const { status, picker, exportSettings } = usePreferencesIO(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <strong>{value.title}</strong>
      <FileUpload
        label={t('Import')}
        disabled={status === 'pending'}
        accept=".json"
        key={picker.key}
        onChange={picker.onChange}
        autoFocus={picker.autoFocus}
      />
      <Button onClick={exportSettings}>{t('Export')}</Button>
      {status === 'error' && <span role="alert">{t('Invalid settings')}</span>}
    </section>
  )
}
