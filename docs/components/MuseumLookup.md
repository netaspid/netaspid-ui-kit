# MuseumLookup

Item lookup / Museum funds. `i` selects an object and its value.

```tsx
import { MuseumLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
