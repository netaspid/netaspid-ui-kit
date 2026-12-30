# SalesDesk

Transactions and contacts CRM. `onChange` reports `id`, `deals`.

```tsx
import { SalesDesk } from 'netaspid-ui-kit'

export const example = (
  <SalesDesk
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
