import { useLocale } from '../locale/useLocale'
import { Tabs } from '../navigation/Navigation'
import { LeadForm } from '../sections/Commerce'
import type { LaunchPageProps } from './types'
import { useLaunchPage } from './useLaunchPage'

export function LaunchPage(props: LaunchPageProps) {
  const { plans, onSend } = props
  const { plan, choose } = useLaunchPage(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Tabs
        label={t('Plan')}
        items={plans.map((item) => ({ id: item.id, label: item.name, content: item.description }))}
        value={plan}
        onChange={choose}
      />
      {plan && <LeadForm label={t('Request')} onSend={(email, signal) => onSend(email, plan, signal)} />}
    </section>
  )
}
