# LicenseSelectionTotal

Selection total / Subscriptions and licences. `set` lists the objects included in the total.

```tsx
import { LicenseSelectionTotal, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseSelectionTotal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
