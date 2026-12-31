import { Avatar } from '../base/display/Avatar'
import { Input } from '../base/fields/Input'
import { Switch } from '../base/fields/Switch'
import { useLocale } from '../locale/useLocale'
import type { AccountProps } from './types'
import { useAccount } from './useAccount'

export function Account(props: AccountProps) {
  const { avatarUrl, disabled } = props
  const { ref, account, rename, toggleNotifications } = useAccount(props)
  const { locale, translate: t } = useLocale()
  return (
    <fieldset ref={ref} className="ns-panel" lang={locale} disabled={disabled}>
      <legend>{t('Personal account')}</legend>
      <div className="ns-row">
        {account.name && <Avatar name={account.name} src={avatarUrl} />}
        <Input
          label={t('Name of operator')}
          name="name"
          autoComplete="name"
          value={account.name}
          onChange={rename}
        />
      </div>
      <Switch
        label={t('Notifications')}
        name="notifications"
        checked={account.notifications}
        onChange={toggleNotifications}
      />
    </fieldset>
  )
}
