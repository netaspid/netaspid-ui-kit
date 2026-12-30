# WorkloadGauge

Workload. `vals` holds the current input values.

```tsx
import { WorkloadGauge } from 'netaspid-ui-kit'

export const example = (
  <WorkloadGauge
    label={"Team"}
    options={["74","%"]}
    onChange={state => console.log(state)}
  />
)
```
