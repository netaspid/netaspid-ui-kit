# LeakDetector

Leak sensors. `onChange` reports the local control state.

```tsx
import { LeakDetector } from 'netaspid-ui-kit'

export const example = (
  <LeakDetector
    label={"Zones"}
    options={["water"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
