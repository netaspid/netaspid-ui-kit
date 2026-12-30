# AgroPair

Record comparison / Greenhouses. `i` and `k2` select the objects to compare.

```tsx
import { AgroPair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Agro",
  type: "watch",
  name: "Greenhouses",
  ic: "humidity",
  names: ["Block 1","Sector A","Section 3"],
  stages: ["Norma","Attention","Verified"],
  measure: "Humidity",
  unit: "%",
  base: 52,
  verb: "Accept",
}

export const example = (
  <AgroPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
