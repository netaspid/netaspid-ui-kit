# BeforeAfter

Comparison of boundaries. `vals` holds the current input values.

```tsx
import { BeforeAfter } from 'netaspid-ui-kit'

export const example = (
  <BeforeAfter
    label={"Focus"}
    options={["20","80"]}
    onChange={state => console.log(state)}
  />
)
```
