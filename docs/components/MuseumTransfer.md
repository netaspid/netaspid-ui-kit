# MuseumTransfer

Ownership transfer / Museum funds. `x` marks transfer to the next owner.

```tsx
import { MuseumTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <MuseumTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
