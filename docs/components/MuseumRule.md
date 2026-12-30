# MuseumRule

Selection rule / Museum funds. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { MuseumRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
