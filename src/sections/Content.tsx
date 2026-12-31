import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { NumberInput } from '../base/fields/NumberInput'
import { Switch } from '../base/fields/Switch'
import { useToggle } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type {
  ActivityFeedProps,
  ArticleCardProps,
  FaqListProps,
  FeatureGridProps,
  MediaCarouselProps,
  PropertyGridProps,
  ReviewThreadProps,
  RoomCardProps,
  WindowFrameProps,
} from './types'
import { roomActions, useMediaCarousel, useReviewThread } from './useContent'

export function ArticleCard({ article, onOpen, children }: ArticleCardProps) {
  return (
    <article className="ns-panel">
      {article.image && <img src={article.image} alt="" style={{ maxWidth: '100%' }} />}
      <h3>
        {onOpen ? (
          <Button variant="ghost" onClick={() => onOpen(article.id)}>
            {article.title}
          </Button>
        ) : (
          article.title
        )}
      </h3>
      <p>{article.description}</p>
      {children}
    </article>
  )
}

export function FeatureGrid({ articles, onOpen }: FeatureGridProps) {
  return (
    <div className="ns-grid">
      {articles.map((article) => (
        <ArticleCard article={article} onOpen={onOpen} key={article.id} />
      ))}
    </div>
  )
}

export function MediaCarousel(props: MediaCarouselProps) {
  const { articles } = props
  const { index, previous, next } = useMediaCarousel(props)
  const { translate: t } = useLocale()
  if (!articles.length) return <span role="status">{t('No content')}</span>
  return (
    <div className="ns-stack">
      <ArticleCard article={articles[index] ?? articles[0]} />
      <div className="ns-row">
        <Button onClick={previous}>{t('Previous')}</Button>
        <output>
          {index + 1} / {articles.length}
        </output>
        <Button onClick={next}>{t('Next')}</Button>
      </div>
    </div>
  )
}

export function FaqList({ articles }: FaqListProps) {
  return (
    <section className="ns-stack">
      {articles.map((article) => (
        <details key={article.id}>
          <summary>{article.title}</summary>
          {article.description}
        </details>
      ))}
    </section>
  )
}

export function PropertyGrid({ label, properties }: PropertyGridProps) {
  return (
    <section className="ns-panel">
      <h3>{label}</h3>
      <dl>
        {properties.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function ActivityFeed({ label, events }: ActivityFeedProps) {
  const { locale } = useLocale()
  return (
    <section className="ns-stack">
      <h3>{label}</h3>
      <ol>
        {events.map((item) => (
          <li key={item.id}>
            <time dateTime={item.at}>{new Date(item.at).toLocaleString(locale, { timeZone: 'UTC' })}</time>{' '}
            {item.text}
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ReviewThread(props: ReviewThreadProps) {
  const { label, comments } = props
  const { draft, set, post } = useReviewThread(props)
  const { translate: t } = useLocale()
  return (
    <form className="ns-stack" onSubmit={post}>
      <ol>
        {comments.map((comment, i) => (
          <li key={i}>{comment}</li>
        ))}
      </ol>
      <Input required label={label} value={draft} onChange={(event) => set(event.target.value)} />
      <Button type="submit">{t('Post')}</Button>
    </form>
  )
}

export function WindowFrame(props: WindowFrameProps) {
  const { label, children, onClose } = props
  const [expanded, toggle] = useToggle({}, true)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <div className="ns-row">
        <Button aria-expanded={expanded} variant="ghost" onClick={toggle}>
          {label}
        </Button>
        {onClose && (
          <Button variant="secondary" onClick={onClose}>
            {t('Close')}
          </Button>
        )}
      </div>
      <div hidden={!expanded}>{children}</div>
    </section>
  )
}

export function RoomCard(props: RoomCardProps) {
  const { room } = props
  const { toggleLight, setTemperature, setBlinds } = roomActions(props)
  const { translate: t } = useLocale()
  return (
    <article className="ns-panel">
      <h3>{room.name}</h3>
      <Switch label={t('Light')} checked={room.light} onChange={toggleLight} />
      <NumberInput
        label={t('Temperature')}
        value={room.temperature}
        min={-50}
        max={60}
        onChange={setTemperature}
      />
      <NumberInput label={t('Blinds')} step={5} max={100} value={room.blinds} onChange={setBlinds} />
    </article>
  )
}
