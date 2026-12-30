# ThermalMap

Stand temperature. `onChange` reports the local control state.

```tsx
import { ThermalMap } from 'netaspid-ui-kit'

export const example = (
  <ThermalMap
    label={"Sensors"}
    options={["temperature"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
