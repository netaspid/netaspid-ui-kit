import { useHistory } from '../hooks/useHistory'
import type { DocumentReviewProps, Review } from './types'

export function useDocumentReview(props: DocumentReviewProps) {
  const h = useHistory<readonly Review[]>(props, [])
  function update(item: Review) {
    h.commit(h.present.map((r) => (r.id === item.id ? item : r)))
  }
  const post = (item: Review) => (text: string) => update({ ...item, notes: [...item.notes, text] })
  const approve = (item: Review) => update({ ...item, approved: !item.approved })
  return { h, post, approve }
}
