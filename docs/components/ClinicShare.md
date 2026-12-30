# ClinicShare

Metric breakdown / Enrollment in the clinic. `i` selects the object whose share appears as a percentage.

```tsx
import { ClinicShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
