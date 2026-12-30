# OnboardValueField

Baseline deviation / Staff adaptation. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { OnboardValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Onboard",
  type: "flow",
  name: "Staff adaptation",
  ic: "users",
  names: ["IT Division","Sales","Operations"],
  stages: ["Access","Introduction","Done"],
  measure: "Participants",
  unit: "people.",
  base: 14,
  verb: "Continue",
}

export const example = (
  <OnboardValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
