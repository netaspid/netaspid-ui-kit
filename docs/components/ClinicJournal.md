# ClinicJournal

Route history / Enrollment in the clinic. `i` selects the final stage shown in the history.

```tsx
import { ClinicJournal, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
