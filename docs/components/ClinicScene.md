# ClinicScene

Admission timing. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { ClinicScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
