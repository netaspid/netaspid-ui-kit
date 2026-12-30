# ClientSegment

Customer segments. `onChange` reports the selected indices in `set`.

```tsx
import { ClientSegment } from 'netaspid-ui-kit'

export const example = (
  <ClientSegment
    label={"Portfolio"}
    options={["VIP","B2B","Partner"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
