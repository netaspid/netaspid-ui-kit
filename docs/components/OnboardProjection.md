# OnboardProjection

Period forecast / Staff adaptation. `q` sets the number of periods used to calculate the forecast.

```tsx
import { OnboardProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <OnboardProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
