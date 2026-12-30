# ClinicRule

Selection rule / Enrollment in the clinic. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { ClinicRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Clinic",
  type: "slots",
  name: "Enrollment in the clinic",
  ic: "clinic",
  names: ["Reception","Diagnostics","Consultation"],
  stages: ["Request","Confirmed","Appointed"],
  measure: "Duration",
  unit: "min",
  base: 30,
  verb: "Write down",
}

export const example = (
  <ClinicRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
