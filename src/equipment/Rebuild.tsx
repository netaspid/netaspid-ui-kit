import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { useLocale } from '../locale/useLocale'
import type { RebuildProps } from './types'
import { useRebuild } from './useRebuild'

export function Rebuild(props: RebuildProps) {
  const { label, onContinue, onAction } = props
  const { amount, active, request, complete, resume } = useRebuild(props)
  const { translate: t } = useLocale()
  if (!(amount >= 0 && amount <= 100)) return <span role="alert">{t('Invalid progress')}</span>
  return (
    <section className="ns-panel">
      <Progress label={label ?? t('Rebuild')} value={amount} />
      <Button
        disabled={complete || active || (!onContinue && !onAction)}
        loading={request.status === 'pending'}
        onClick={resume}
      >
        {t(complete ? 'Completed' : active ? 'Running' : request.status === 'error' ? 'Retry' : 'Continue')}
      </Button>
      {request.status === 'error' && <span role="alert">{t('Could not resume')}</span>}
      {request.status === 'success' && <span role="status">{t('Request accepted')}</span>}
    </section>
  )
}
