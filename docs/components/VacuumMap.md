# VacuumMap

Cleaning area. `onChange` reports the local control state.

```tsx
import { VacuumMap } from 'netaspid-ui-kit'

export const example = (
  <VacuumMap
    label={"Robot"}
    options={["Hall","Hall","Kitchen"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
