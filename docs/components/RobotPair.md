# RobotPair

Record comparison / Robotics. `i` and `k2` select the objects to compare.

```tsx
import { RobotPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <RobotPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
