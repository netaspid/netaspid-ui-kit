import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { Checkbox } from '../base/fields/Checkbox'
import { Input } from '../base/fields/Input'
import { useLocale } from '../locale/useLocale'
import { used } from './capacity'
import type { ObjectExplorerProps, PoolDetailsProps } from './types'
import { useObjectExplorer, usePoolDetails } from './useObjectExplorer'

function PoolDetails(props: PoolDetailsProps) {
  const { pool, unit } = props
  const {
    tab,
    open,
    editing,
    edit,
    name,
    rename,
    size,
    resize,
    free,
    validName,
    validSize,
    addVolume,
    startEditing,
  } = usePoolDetails(props)
  const { locale, translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <strong>{pool.name}</strong>
      <div className="ns-row">
        {['Overview', 'Volumes', 'Events'].map((item) => (
          <Button variant="secondary" key={item} aria-pressed={tab === item} onClick={() => open(item)}>
            {t(item)}
          </Button>
        ))}
      </div>
      {tab === 'Overview' && <Progress label={t('Used')} max={pool.capacity} value={used(pool)} />}
      {tab === 'Volumes' && (
        <ul>
          {pool.volumes.map((v) => (
            <li key={v.name}>
              {v.name} · {v.size.toLocaleString(locale)} {unit}
            </li>
          ))}
        </ul>
      )}
      {tab === 'Events' && (
        <ol>
          {pool.events?.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ol>
      )}
      <span>
        {t('Available')} {free.toLocaleString(locale)} {unit}
      </span>
      {editing && !pool.locked && free > 0 ? (
        <fieldset className="ns-stack">
          <legend>{t('New volume')}</legend>
          <Input
            label={t('Volume name')}
            value={name}
            onChange={(e) => rename(e.target.value)}
            maxLength={32}
            error={name && !validName ? t('Enter a unique name without spaces') : undefined}
          />
          <Input
            label={t('Size') + ' (' + unit + ')'}
            type="number"
            min={1}
            max={free}
            step={1}
            value={size}
            onChange={(e) => resize(e.target.value)}
            error={!validSize ? t('Invalid size') : undefined}
          />
          <div className="ns-row">
            <Button disabled={!validName || !validSize} onClick={addVolume}>
              {t('Create')}
            </Button>
            <Button variant="secondary" onClick={() => edit(false)}>
              {t('Cancel')}
            </Button>
          </div>
        </fieldset>
      ) : (
        <Button disabled={pool.locked || !free} onClick={startEditing}>
          {t('New volume')}
        </Button>
      )}
    </section>
  )
}

export function ObjectExplorer(props: ObjectExplorerProps) {
  const { label, unit } = props
  const { pools, create, invalid, checked, view, show, active, subset, toggle, choosePool } =
    useObjectExplorer(props)
  const { locale, translate: t } = useLocale()
  if (invalid) return <span role="alert">{t('Invalid storage configuration')}</span>
  return (
    <section className="ns-panel" aria-label={label}>
      <strong>{label}</strong>
      {!active ? (
        t('No data')
      ) : (
        <>
          <div className="ns-row">
            {['Split', 'Stack', 'Compare'].map((v) => (
              <Button key={v} variant="secondary" aria-pressed={view === v} onClick={() => show(v)}>
                {t(v)}
              </Button>
            ))}
          </div>
          <div className={view === 'Split' ? 'ns-grid' : 'ns-stack'}>
            <div className="ns-stack">
              {pools.map((pool, i) => (
                <div key={pool.id} className="ns-row">
                  <Checkbox
                    label={t('Compare {name}', { name: pool.name })}
                    checked={checked.includes(pool.id)}
                    onChange={() => toggle(pool.id)}
                  />
                  <Button aria-pressed={active.id === pool.id} onClick={choosePool(i, pool)}>
                    {pool.name}
                  </Button>
                </div>
              ))}
            </div>
            {view === 'Compare' ? (
              <div className="ns-scroll">
                <table>
                  <caption>
                    {t('Capacity')} ({unit})
                  </caption>
                  <thead>
                    <tr>
                      <th>{t('Name')}</th>
                      <th>{t('Used')}</th>
                      <th>{t('Available')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(subset.length ? subset : pools).map((p) => (
                      <tr key={p.id}>
                        <th scope="row">{p.name}</th>
                        <td>{used(p).toLocaleString(locale)}</td>
                        <td>{(p.capacity - used(p)).toLocaleString(locale)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <PoolDetails key={active.id} pool={active} unit={unit} create={create} />
            )}
          </div>
        </>
      )}
    </section>
  )
}
