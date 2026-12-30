# LicenseThreshold

Threshold check / Subscriptions and licences. `vals.sum` sets the threshold for highlighting values.

```tsx
import { LicenseThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
