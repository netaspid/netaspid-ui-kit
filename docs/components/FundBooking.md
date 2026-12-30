# FundBooking

Scheduled action / Charity. `i` selects an object, `k` selects a time slot and `x` marks booking.

```tsx
import { FundBooking, type DomainProfile } from 'netaspid-ui-kit'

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
  <FundBooking
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
