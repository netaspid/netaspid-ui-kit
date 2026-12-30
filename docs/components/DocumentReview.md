# DocumentReview

Editing and harmonization. `onChange` reports `id`, `done`, `notes`, `approved`, `drafts`.

```tsx
import { DocumentReview } from 'netaspid-ui-kit'

export const example = (
  <DocumentReview
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
