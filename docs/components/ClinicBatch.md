# ClinicBatch

Batch operation / Enrollment in the clinic. `set` lists the selected indices and `x` confirms the operation.

```tsx
import { ClinicBatch, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicBatch
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
