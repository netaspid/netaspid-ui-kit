# CargoProjection

Period forecast / Transportation. `q` sets the number of periods used to calculate the forecast.

```tsx
import { CargoProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <CargoProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
