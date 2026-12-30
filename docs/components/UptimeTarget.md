# UptimeTarget

Accessibility objective. `vals` holds the current input values.

```tsx
import { UptimeTarget } from 'netaspid-ui-kit'

export const example = (
  <UptimeTarget
    label={"Service"}
    options={["99","%"]}
    onChange={state => console.log(state)}
  />
)
```
