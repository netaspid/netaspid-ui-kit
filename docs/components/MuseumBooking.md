# MuseumBooking

Scheduled action / Museum funds. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { MuseumBooking, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Museum",
  type: "review",
  name: "Museum funds",
  ic: "building",
  names: ["Sketch","Sculpture","Photography"],
  stages: ["Reception","Description","At the foundation"],
  measure: "Objects",
  unit: "units.",
  base: 26,
  verb: "Accept",
}

export const example = (
  <MuseumBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
