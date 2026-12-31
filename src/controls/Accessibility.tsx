import { Link } from '../base/actions/Link'
import { Icon } from '../base/icons/Icon'
import { useLocale } from '../locale/useLocale'
import type {
  FocusRingProps,
  IconLabelProps,
  NotificationDotProps,
  PresenceDotProps,
  SkipLinkProps,
  VisuallyHiddenProps,
} from './types'

export function VisuallyHidden({ children }: VisuallyHiddenProps) {
  return <span className="ns-visually-hidden">{children}</span>
}

export function FocusRing({ children }: FocusRingProps) {
  return <span className="ns-focus-ring">{children}</span>
}

export function SkipLink({ label, href }: SkipLinkProps) {
  return (
    <Link className="ns-skip-link" href={href}>
      {label}
    </Link>
  )
}

export function IconLabel({ label, icon }: IconLabelProps) {
  return (
    <span className="ns-row">
      <Icon name={icon} />
      {label}
    </span>
  )
}

export function PresenceDot({ label, status }: PresenceDotProps) {
  const { translate: t } = useLocale()
  return (
    <span role="status" className="ns-row">
      <span
        aria-hidden
        style={{
          color:
            status === 'online'
              ? 'var(--ui-color-success, #087753)'
              : status === 'away'
                ? 'var(--ui-color-warning, #995100)'
                : 'currentColor',
        }}
      >
        ●
      </span>
      {label} · {t(status)}
    </span>
  )
}

export function NotificationDot({ label, count }: NotificationDotProps) {
  const { locale, translate: t } = useLocale()
  if (!Number.isSafeInteger(count) || count < 0) return <span role="alert">{t('Invalid count')}</span>
  return (
    <span className="ns-row" role="status">
      {label} <strong className="ns-notification-count">{count.toLocaleString(locale)}</strong>
    </span>
  )
}
