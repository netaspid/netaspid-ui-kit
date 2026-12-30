# OnboardThreshold

Threshold check / Staff adaptation. `vals.sum` sets the threshold for highlighting values.

```tsx
import { OnboardThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <OnboardThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
