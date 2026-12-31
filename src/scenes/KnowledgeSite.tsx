import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { Switch } from '../base/fields/Switch'
import { useLocale } from '../locale/useLocale'
import { ArticleCard } from '../sections/Content'
import type { KnowledgeSiteProps } from './types'
import { useKnowledgeSite } from './useKnowledgeSite'

export function KnowledgeSite(props: KnowledgeSiteProps) {
  const { visible, saved, query, filter, bookmarks, show, active, open, toggleBookmark } =
    useKnowledgeSite(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Input label={t('Search')} type="search" value={query} onChange={(e) => filter(e.target.value)} />
      <Switch label={t('Bookmarks')} checked={bookmarks} onChange={() => show(!bookmarks)} />
      {active && <Button onClick={() => open(undefined)}>{t('Back')}</Button>}
      {visible.map((item) => (
        <ArticleCard key={item.id} article={item} onOpen={open}>
          <Button aria-pressed={saved.includes(item.id)} onClick={() => toggleBookmark(item.id)}>
            {t('Bookmark')}
          </Button>
        </ArticleCard>
      ))}
    </section>
  )
}
