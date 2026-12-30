# SolarRelation

Related item / Solar power. `i` selects the current link.

```tsx
import { SolarRelation, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Solar",
  type: "watch",
  name: "Solar power",
  ic: "solar",
  names: ["North","East","West"],
  stages: ["Norma","Signal","Verified"],
  measure: "Power",
  unit: "kW",
  base: 58,
  verb: "Mark",
}

export const example = (
  <SolarRelation
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
