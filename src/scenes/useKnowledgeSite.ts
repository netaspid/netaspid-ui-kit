import { useState } from 'react'
import { useMultiValue } from '../hooks/useMultiValue'
import { useLocale } from '../locale/useLocale'
import type { KnowledgeSiteProps } from './types'

export function useKnowledgeSite(props: KnowledgeSiteProps) {
  const { selected: saved, toggle: toggleBookmark } = useMultiValue<string>(props)
  const [query, filter] = useState('')
  const [bookmarks, show] = useState(false)
  const [active, open] = useState<string>()
  const { locale } = useLocale()
  const visible = props.articles.filter(
    (item) =>
      (!bookmarks || saved.includes(item.id)) &&
      (!active || active === item.id) &&
      (item.title + ' ' + item.description)
        .toLocaleLowerCase(locale)
        .includes(query.toLocaleLowerCase(locale)),
  )
  return { visible, saved, query, filter, bookmarks, show, active, open, toggleBookmark }
}
