# PortThreshold

Threshold check / Maritime logistics. `vals.sum` sets the threshold for highlighting values.

```tsx
import { PortThreshold, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Port",
  type: "delivery",
  name: "Maritime logistics",
  ic: "anchor",
  names: ["Board 15","Pier 7","Doc 2"],
  stages: ["Reid","Pier","Warehouse"],
  measure: "Cargo",
  unit: "tha",
  base: 250,
  verb: "Move it",
}

export const example = (
  <PortThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
