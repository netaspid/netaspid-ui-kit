# LicenseRule

Selection rule / Subscriptions and licences. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { LicenseRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
