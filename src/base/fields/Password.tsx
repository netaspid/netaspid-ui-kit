import { useToggle } from '../../hooks/useValue'
import { useLocale } from '../../locale/useLocale'
import { IconButton } from '../actions/IconButton'
import { Input } from './Input'
import type { PasswordProps } from './types'

/** Toggle visibility of a password. */
export function Password(props: PasswordProps) {
  const [visible, toggle] = useToggle({})
  const { translate: t } = useLocale()
  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      action={
        <IconButton
          icon={visible ? 'eye-off' : 'contrast'}
          aria-label={visible ? t('Hide password') : t('Show password')}
          disabled={props.disabled}
          onClick={toggle}
        />
      }
    />
  )
}
