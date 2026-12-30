# PortProjection

Period forecast / Maritime logistics. `q` sets the number of periods used to calculate the forecast.

```tsx
import { PortProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <PortProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
