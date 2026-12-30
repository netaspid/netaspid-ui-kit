# MuseumMetric

Period indicator / Museum funds. `i` selects the object and `k` selects the period.

```tsx
import { MuseumMetric, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumMetric
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
