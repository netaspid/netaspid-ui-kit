# FundCapacitySegments

Structure / Charity. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { FundCapacitySegments, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundCapacitySegments
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
