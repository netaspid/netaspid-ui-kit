# MuseumPair

Record comparison / Museum funds. `i` and `k2` select the objects to compare.

```tsx
import { MuseumPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
