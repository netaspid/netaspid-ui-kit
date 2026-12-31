import { Button } from '../base/actions/Button'
import { HistoryButtons } from '../controls/HistoryButtons'
import { useLocale } from '../locale/useLocale'
import { RoomCard } from '../sections/Content'
import type { SmartHomeProps } from './types'
import { useSmartHome } from './useSmartHome'

export function SmartHome(props: SmartHomeProps) {
  const { h, preset, save, update, restore } = useSmartHome(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <div className="ns-grid">
        {h.present.map((room) => (
          <RoomCard key={room.id} room={room} onChange={update(room)} />
        ))}
      </div>
      <div className="ns-row">
        <Button onClick={() => save(h.present)}>{t('Save scene')}</Button>
        <Button disabled={!preset} onClick={restore}>
          {t('Restore')}
        </Button>
        <HistoryButtons history={h} />
      </div>
    </section>
  )
}
