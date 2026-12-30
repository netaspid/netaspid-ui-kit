# HumidityGauge

Humidity. `vals` holds the current input values.

```tsx
import { HumidityGauge } from 'netaspid-ui-kit'

export const example = (
  <HumidityGauge
    label={"Cabinet"}
    options={["48","%"]}
    onChange={state => console.log(state)}
  />
)
```
