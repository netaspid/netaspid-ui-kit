# ClinicPair

Record comparison / Enrollment in the clinic. `i` and `k2` select the objects to compare.

```tsx
import { ClinicPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
