# OnboardShare

Metric breakdown / Staff adaptation. `i` selects the object whose share appears as a percentage.

```tsx
import { OnboardShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <OnboardShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
