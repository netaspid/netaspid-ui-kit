# MuseumThreshold

Threshold check / Museum funds. `vals.sum` sets the threshold for highlighting values.

```tsx
import { MuseumThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
