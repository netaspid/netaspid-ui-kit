# MuseumValueField

Baseline deviation / Museum funds. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { MuseumValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
