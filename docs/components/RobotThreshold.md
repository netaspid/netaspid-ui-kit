# RobotThreshold

Threshold check / Robotics. `vals.sum` sets the threshold for highlighting values.

```tsx
import { RobotThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <RobotThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
