import { Checkbox } from '../base/fields/Checkbox'
import { HistoryButtons } from '../controls/HistoryButtons'
import { useLocale } from '../locale/useLocale'
import { ReviewThread } from '../sections/Content'
import type { DocumentReviewProps } from './types'
import { useDocumentReview } from './useDocumentReview'

export function DocumentReview(props: DocumentReviewProps) {
  const { h, post, approve } = useDocumentReview(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      {h.present.map((item) => (
        <article className="ns-stack" key={item.id}>
          <strong>{item.title}</strong>
          <ReviewThread label={t('Comment')} comments={item.notes} onPost={post(item)} />
          <Checkbox label={t('Approved')} checked={item.approved} onChange={() => approve(item)} />
        </article>
      ))}
      <HistoryButtons history={h} />
    </section>
  )
}
