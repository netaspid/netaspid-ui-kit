# MuseumSignal

Analytics dashboard / Museum funds. `i` selects the object and `k` selects the chart mode.

```tsx
import { MuseumSignal, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumSignal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
