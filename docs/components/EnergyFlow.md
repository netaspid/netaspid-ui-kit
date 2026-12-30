# EnergyFlow

Energy flows. `onChange` reports the local control state.

```tsx
import { EnergyFlow } from 'netaspid-ui-kit'

export const example = (
  <EnergyFlow
    label={"Sources"}
    options={["energy"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
