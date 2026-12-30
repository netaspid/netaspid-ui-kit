# FundProjection

Period forecast / Charity. `q` sets the number of periods used to calculate the forecast.

```tsx
import { FundProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
