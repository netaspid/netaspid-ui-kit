import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import { useValue } from '../hooks/useValue'
import type { LeadFormProps, PromoCodeProps } from './types'

export function usePromoCode(props: PromoCodeProps) {
  const { promotion } = props
  const [code, change] = useValue(props, '')
  const [draft, set] = useState('')
  const [error, warn] = useState(false)
  const remove = () => {
    change('')
    set('')
  }
  const apply = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const valid = promotion.code === draft.trim() && promotion.percent >= 0 && promotion.percent <= 100
    warn(!valid)
    if (valid) change(promotion.code)
  }
  const edit = (e: React.ChangeEvent<HTMLInputElement>) => {
    set(e.target.value)
    warn(false)
  }
  return { code, draft, error, remove, apply, edit }
}

export function useLeadForm({ onSend }: LeadFormProps) {
  const [email, set] = useState('')
  const [consent, agree] = useState(false)
  const { submit, status, cancel } = useRequest(onSend)
  const busy = status === 'pending'
  const send = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (consent) void submit(email)
  }
  return { email, set, consent, agree, status, cancel, busy, send }
}
