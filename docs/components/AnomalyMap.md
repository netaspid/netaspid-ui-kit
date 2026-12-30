# AnomalyMap

Anomalies. `onChange` reports the local control state.

```tsx
import { AnomalyMap } from 'netaspid-ui-kit'

export const example = (
  <AnomalyMap
    label={"Services"}
    options={["activity"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
