# ClinicQuantityStepper

Places / Enrollment in the clinic. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { ClinicQuantityStepper, type DomainProfile } from 'netaspid-ui-kit'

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
  <ClinicQuantityStepper
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
