# ClosableTabs

Closed tabs. `vals` holds the current input values.

```tsx
import { ClosableTabs } from 'netaspid-ui-kit'

export const example = (
  <ClosableTabs
    label={"Editorial"}
    options={["main.ts","app.css","docs.md"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
