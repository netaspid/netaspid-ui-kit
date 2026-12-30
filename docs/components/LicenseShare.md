# LicenseShare

Metric breakdown / Subscriptions and licences. `i` selects the object whose share appears as a percentage.

```tsx
import { LicenseShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
