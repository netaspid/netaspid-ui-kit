# NewsletterField

Subscription for news. `vals` holds the current input values.

```tsx
import { NewsletterField } from 'netaspid-ui-kit'

export const example = (
  <NewsletterField
    label={"Letters from the editorial board"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
