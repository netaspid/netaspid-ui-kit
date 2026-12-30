# LicenseLookup

Item lookup / Subscriptions and licences. `i` selects an object and its value.

```tsx
import { LicenseLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
