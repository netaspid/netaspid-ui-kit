import { Button } from '../base/actions/Button'
import type { OptionsProps, SubjectProps } from './types'

export function Subject<T>({ model: m, title, children, navigate, keepDetail = false }: SubjectProps<T>) {
  const { record, records, t, profile, locale, select } = m
  return (
    <section className="ns-panel" lang={locale} aria-label={profile.name}>
      <h3>
        {profile.name} · {m.label ?? t(title)}
      </h3>
      {!record ? (
        <span role="status">{t('No records')}</span>
      ) : (
        <>
          <div className="ns-row" role="group" aria-label={t('Records')}>
            {records.map((r) => (
              <Button
                variant="secondary"
                key={r.id}
                aria-pressed={record.id === r.id}
                onClick={() => select(r, keepDetail ? m.detail : undefined)}
              >
                {r.name}
              </Button>
            ))}
          </div>
          <div className="ns-stack" key={record.id}>
            {children(record)}
          </div>
        </>
      )}
      {navigate && (
        <Button variant="ghost" onClick={() => navigate(profile.code + 'Scene')}>
          {t('Scenario')}
        </Button>
      )}
    </section>
  )
}

export function Options({ items, value, label, onChange }: OptionsProps) {
  return (
    <div role="group" className="ns-row" aria-label={label}>
      {items.map((option) => (
        <Button
          key={option}
          variant="secondary"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
