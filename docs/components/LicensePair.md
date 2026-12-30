# LicensePair

Record comparison / Subscriptions and licences. `i` and `k2` select the objects to compare.

```tsx
import { LicensePair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "License",
  type: "quota",
  name: "Subscriptions and licences",
  ic: "key",
  names: ["Studio","Office","Design"],
  stages: ["Request","Preparation","Appointed"],
  measure: "Places",
  unit: "pcs.",
  base: 35,
  verb: "Designate",
}

export const example = (
  <LicensePair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
