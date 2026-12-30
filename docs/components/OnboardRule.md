# OnboardRule

Selection rule / Staff adaptation. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { OnboardRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <OnboardRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
