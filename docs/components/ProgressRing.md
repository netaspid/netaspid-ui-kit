# ProgressRing

Ring progress. `vals` holds the current input values.

```tsx
import { ProgressRing } from 'netaspid-ui-kit'

export const example = (
  <ProgressRing
    label={"Index"}
    options={["73","%"]}
    onChange={state => console.log(state)}
  />
)
```
