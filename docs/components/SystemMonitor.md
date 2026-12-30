# SystemMonitor

Resource monitor. `onChange` reports the local control state.

```tsx
import { SystemMonitor } from 'netaspid-ui-kit'

export const example = (
  <SystemMonitor
    label={"Loading"}
    options={["CPU","RAM","GPU"]}
    onChange={state => console.log(state)}
  />
)
```
