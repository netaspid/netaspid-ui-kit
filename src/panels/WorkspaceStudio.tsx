import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { ColorPicker } from '../base/fields/ColorPicker'
import { FileUpload } from '../base/fields/FileUpload'
import { Input } from '../base/fields/Input'
import { HistoryButtons } from '../controls/HistoryButtons'
import { useLocale } from '../locale/useLocale'
import type { Profile, SettingProps, WorkspaceStudioProps } from './types'
import { useWorkspaceStudio } from './useWorkspaceStudio'
import { heights, isWorkspace, radii, sizes, styles, themes } from './workspace'

function Setting({ label, value, options, change }: SettingProps) {
  const { translate: t, locale } = useLocale()
  return (
    <label>
      {t(label)}{' '}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {typeof o === 'number' ? o.toLocaleString(locale) + ' ' + t('px') : t(o)}
          </option>
        ))}
      </select>
    </label>
  )
}

export function WorkspaceStudio(props: WorkspaceStudioProps) {
  const { label, onExport } = props
  const {
    history,
    select,
    draft,
    items,
    request,
    pending,
    profile,
    update,
    picker,
    exportWorkspaces,
    toggleLock,
    setAccent,
    toggleDetail,
    save,
    cancel,
  } = useWorkspaceStudio(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel" aria-label={label}>
      <strong>{label}</strong>
      <div className="ns-row">
        <FileUpload
          label={t('Import')}
          disabled={pending}
          accept=".json,application/json"
          key={picker.key}
          onChange={picker.onChange}
          autoFocus={picker.autoFocus}
        />
        {onExport && (
          <Button disabled={!isWorkspace(items)} onClick={exportWorkspaces}>
            {t('Export')}
          </Button>
        )}
      </div>
      {request.status === 'error' && <span role="alert">{t('Invalid workspace file')}</span>}
      {!isWorkspace(items) ? (
        <span role="status">{t('Select a workspace file')}</span>
      ) : (
        <>
          <div className="ns-row">
            {items.map((p) => (
              <Button
                variant="secondary"
                key={p.id}
                aria-pressed={p.id === profile.id}
                onClick={() => select(p.id)}
              >
                {p.name}
              </Button>
            ))}
          </div>
          <fieldset className="ns-panel" disabled={pending}>
            <legend>{t('Settings')}</legend>
            <div className="ns-row">
              <Setting
                label="Style"
                options={styles}
                value={profile.style}
                change={(style) => update({ style: style as Profile['style'] })}
              />
              <Setting
                label="Theme"
                options={themes}
                value={profile.theme}
                change={(theme) => update({ theme: theme as Profile['theme'] })}
              />
              <Setting
                label="Text size"
                options={sizes}
                value={profile.size}
                change={(v) => update({ size: Number(v) })}
              />
              <Setting
                label="Radius"
                options={radii}
                value={profile.radius}
                change={(v) => update({ radius: Number(v) })}
              />
              <Setting
                label="Height"
                options={heights}
                value={profile.height}
                change={(v) => update({ height: Number(v) })}
              />
            </div>
            <Checkbox label={t('Use theme accent')} checked={profile.locked} onChange={toggleLock} />
            <ColorPicker
              label={t('Accent')}
              disabled={profile.locked}
              value={profile.accent}
              onChange={setAccent}
            />
            <Checkbox label={t('Show details')} checked={profile.detail} onChange={toggleDetail} />
            <Input
              label={t('Shortcut')}
              maxLength={63}
              value={profile.keys}
              onChange={(e) => update({ keys: e.target.value })}
            />
          </fieldset>
          <section
            className="ns-panel"
            aria-label={t('Preview')}
            data-style={profile.style}
            data-theme={profile.theme}
            style={{ fontSize: profile.size, borderRadius: profile.radius }}
          >
            {profile.name}
            <Button
              type="button"
              aria-disabled
              style={{
                backgroundColor: profile.locked ? undefined : profile.accent,
                height: profile.height,
                borderRadius: profile.radius,
              }}
            >
              {t('Preview')}
            </Button>
            {profile.detail && <kbd>{profile.keys}</kbd>}
          </section>
          <div className="ns-row">
            <Button disabled={!draft || pending} onClick={save}>
              {t('Save')}
            </Button>
            <Button variant="secondary" disabled={!draft && !pending} onClick={cancel}>
              {t('Cancel')}
            </Button>
            <HistoryButtons history={history} disabled={!!draft || pending} variant="secondary" />
          </div>
        </>
      )}
    </section>
  )
}
