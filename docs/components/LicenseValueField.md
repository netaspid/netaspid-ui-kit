# LicenseValueField

Baseline deviation / Subscriptions and licences. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { LicenseValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
