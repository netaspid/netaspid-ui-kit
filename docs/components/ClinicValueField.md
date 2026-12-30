# ClinicValueField

Baseline deviation / Enrollment in the clinic. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { ClinicValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
