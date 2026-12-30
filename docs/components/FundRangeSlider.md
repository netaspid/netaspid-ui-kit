# FundRangeSlider

Boundaries / Charity. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { FundRangeSlider, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Fund",
  type: "quota",
  name: "Charity",
  ic: "heart",
  names: ["Fund 1","Equipment","Training"],
  stages: ["Collection","Request","Fixed"],
  measure: "Contributions",
  unit: "k ₽",
  base: 320,
  verb: "Distribute",
}

export const example = (
  <FundRangeSlider
    profile={profile}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
