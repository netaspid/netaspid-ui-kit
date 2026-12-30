# CargoRule

Selection rule / Transportation. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { CargoRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Cargo",
  type: "delivery",
  name: "Transportation",
  ic: "parcel",
  names: ["Container A","Tara 55","Palletta 8"],
  stages: ["Loading","Transit","Unloading"],
  measure: "Weight",
  unit: "kilogram",
  base: 680,
  verb: "Send",
}

export const example = (
  <CargoRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
