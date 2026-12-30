# CargoValueField

Baseline deviation / Transportation. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { CargoValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <CargoValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
