# RobotRule

Selection rule / Robotics. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { RobotRule, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Robot",
  type: "watch",
  name: "Robotics",
  ic: "robot",
  names: ["Capture","Conveyor","Driver"],
  stages: ["Norma","Signal","Verified"],
  measure: "Cycle",
  unit: "s",
  base: 34,
  verb: "Accept",
}

export const example = (
  <RobotRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
