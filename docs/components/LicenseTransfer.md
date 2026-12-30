# LicenseTransfer

Ownership transfer / Subscriptions and licences. `x` marks transfer to the next owner.

```tsx
import { LicenseTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
