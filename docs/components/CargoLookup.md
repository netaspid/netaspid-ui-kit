# CargoLookup

Item lookup / Transportation. `i` selects an object and its value.

```tsx
import { CargoLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <CargoLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
