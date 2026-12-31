import { Button } from '../base/actions/Button'
import { DeviceInfo } from './Devices'
import type { EquipmentMapProps } from './types'
import { useEquipmentMap } from './useEquipmentMap'

export function EquipmentMap(props: EquipmentMapProps) {
  const { label } = props
  const {
    t,
    invalid,
    filter,
    setFilter,
    view,
    setView,
    visible,
    selected,
    width,
    temp,
    pick,
    register,
    navigate,
    locate,
    togglePath,
  } = useEquipmentMap(props)
  if (invalid) return <span role="alert">{t('Invalid slot configuration')}</span>
  return (
    <section className="ns-panel" aria-label={label}>
      <strong>{label}</strong>
      <div className="ns-row">
        <label>
          {t('View')}{' '}
          <select value={view} onChange={(e) => setView(e.target.value)}>
            {['Physical', 'List', 'Thermal'].map((option) => (
              <option key={option} value={option}>
                {t(option)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Filter')}{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {['All', 'Issues', 'Located'].map((option) => (
              <option key={option} value={option}>
                {t(option)}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!selected ? (
        <span role="status">{t('No devices')}</span>
      ) : (
        <>
          <div className="ns-scroll">
            <div
              className="ns-grid"
              style={{ gridTemplateColumns: 'repeat(' + width + ', minmax(6rem,1fr))' }}
            >
              {visible.map((slot, i) => (
                <Button
                  key={slot.id}
                  ref={register(slot)}
                  variant={slot.id === selected.id ? 'primary' : 'secondary'}
                  aria-pressed={slot.id === selected.id}
                  style={{ height: 'auto', minHeight: '3rem', whiteSpace: 'normal' }}
                  onClick={() => pick(slot.id)}
                  onKeyDown={navigate(i)}
                >
                  {slot.name} ·{' '}
                  {view === 'Thermal'
                    ? slot.temperature === undefined
                      ? t('Unknown')
                      : temp.format(slot.temperature)
                    : t(slot.status)}
                  {slot.located && ' · ' + t('LED')}
                  {slot.pathB === false && ' · ' + t('Path B offline')}
                </Button>
              ))}
            </div>
          </div>
          <DeviceInfo device={selected} />
          <div className="ns-row">
            <Button aria-pressed={!!selected.located} onClick={locate}>
              {t('Locate')}
            </Button>
            {selected.pathB !== undefined && (
              <Button
                disabled={selected.status === 'offline'}
                aria-pressed={selected.pathB}
                onClick={togglePath}
              >
                {t('Path B')}
              </Button>
            )}
          </div>
        </>
      )}
    </section>
  )
}
