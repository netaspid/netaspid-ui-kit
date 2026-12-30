# KnowledgeSite

Website and magazine. `onChange` reports `id`, `filter`, `query`, `saved`, `section`.

```tsx
import { KnowledgeSite } from 'netaspid-ui-kit'

export const example = (
  <KnowledgeSite
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
