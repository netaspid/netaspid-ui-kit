# PitchProjection

Period forecast / Advertising agency. `q` sets the number of periods used to calculate the forecast.

```tsx
import { PitchProjection, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Pitch",
  type: "review",
  name: "Advertising agency",
  ic: "landing",
  names: ["Campaign","Creative","Announcement"],
  stages: ["Idea","Customer","Done"],
  measure: "Coverage",
  unit: "k.",
  base: 48,
  verb: "Accept",
}

export const example = (
  <PitchProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
