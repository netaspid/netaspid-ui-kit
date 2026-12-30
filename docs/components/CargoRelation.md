# CargoRelation

Related item / Transportation. `i` selects the current link.

```tsx
import { CargoRelation, type DomainProfile } from 'netaspid-ui-kit'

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
  <CargoRelation
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
