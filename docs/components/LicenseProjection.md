# LicenseProjection

Period forecast / Subscriptions and licences. `q` sets the number of periods used to calculate the forecast.

```tsx
import { LicenseProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <LicenseProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
