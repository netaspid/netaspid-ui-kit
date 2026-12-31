import { Button } from '../base/actions/Button'
import { useLocale } from '../locale/useLocale'
import type { WarehouseMapProps } from './types'
import { useWarehouseMap } from './useWarehouseMap'

export function WarehouseMap(props: WarehouseMapProps) {
  const { items, toggle } = useWarehouseMap(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-grid">
      {items.map((item) => (
        <section key={item.id} className="ns-panel">
          <strong>{item.name}</strong>
          <output>{item.quantity}</output>
          <Button disabled={item.quantity <= 0} onClick={() => toggle(item)}>
            {t('Pick')}
          </Button>
        </section>
      ))}
    </div>
  )
}
