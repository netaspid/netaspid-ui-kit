# RobotShare

Metric breakdown / Robotics. `i` selects the object whose share appears as a percentage.

```tsx
import { RobotShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <RobotShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
