# ClinicLookup

Item lookup / Enrollment in the clinic. `i` selects an object and its value.

```tsx
import { ClinicLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
