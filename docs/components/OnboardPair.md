# OnboardPair

Record comparison / Staff adaptation. `i` and `k2` select the objects to compare.

```tsx
import { OnboardPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <OnboardPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
