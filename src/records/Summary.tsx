import type { Records } from './types'

import { total } from './model'
export function summary(model: Records) {
  return (
    <output>
      {model.t('Selected')} {model.selected.length} · {total(model, model.selected)}
    </output>
  )
}
