import { Button } from '../base/actions/Button'
import { useLocale } from '../locale/useLocale'
import type { PipelineMonitorProps } from './types'
import { usePipelineMonitor } from './usePipelineMonitor'

export function PipelineMonitor(props: PipelineMonitorProps) {
  const { steps } = props
  const { index, status, submit, cancel } = usePipelineMonitor(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <ol>
        {steps.map((step, i) => (
          <li key={step} aria-current={index === i ? 'step' : undefined}>
            {step} {i < index && t('Done')}
          </li>
        ))}
      </ol>
      {status === 'error' && <span role="alert">{t('Step failed')}</span>}
      <Button
        disabled={index >= steps.length}
        loading={status === 'pending'}
        onClick={() => void submit(steps[index])}
      >
        {t(status === 'error' ? 'Retry' : 'Run')}
      </Button>
      {status === 'pending' && <Button onClick={cancel}>{t('Cancel')}</Button>}
    </section>
  )
}
