import { Button } from '../base/actions/Button'
import { useLocale } from '../locale/useLocale'
import type { HistoryButtonsProps } from './types'

export function HistoryButtons({ history, disabled, variant }: HistoryButtonsProps) {
  const { translate: t } = useLocale()
  return (
    <>
      <Button variant={variant} disabled={disabled || !history.canUndo} onClick={history.undo}>
        {t('Undo')}
      </Button>
      <Button variant={variant} disabled={disabled || !history.canRedo} onClick={history.redo}>
        {t('Redo')}
      </Button>
    </>
  )
}
