import { useRef } from 'react'
import { useFormReset } from '../hooks/useFormReset'
import { useValue } from '../hooks/useValue'
import type { AccountProps, AccountValue } from './types'

export function useAccount(props: AccountProps) {
  const { initialState } = props
  const ref = useRef<HTMLFieldSetElement>(null)
  const [account, change, reset] = useValue<AccountValue>(props, {
    name: initialState?.name ?? '',
    notifications: initialState?.notifications ?? false,
  })
  useFormReset(ref, reset)
  const rename = (event: React.ChangeEvent<HTMLInputElement>) =>
    change({ ...account, name: event.currentTarget.value })
  const toggleNotifications = (event: React.ChangeEvent<HTMLInputElement>) =>
    change({ ...account, notifications: event.currentTarget.checked })
  return { ref, account, rename, toggleNotifications }
}
