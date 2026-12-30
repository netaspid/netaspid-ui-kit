# DoorSensor

Door sensor. `onChange` reports the local control state.

```tsx
import { DoorSensor } from 'netaspid-ui-kit'

export const example = (
  <DoorSensor
    label={"Warehouse"}
    options={["Closed","Open"]}
    onChange={state => console.log(state)}
  />
)
```
