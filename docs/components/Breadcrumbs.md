# Breadcrumbs

Navigation chain. `onAction` reports the activated command.

```tsx
import { Breadcrumbs } from 'netaspid-ui-kit'

export const example = (
  <Breadcrumbs
    onAction={command => console.log(command)}
  />
)
```
