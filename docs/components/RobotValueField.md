# RobotValueField

Baseline deviation / Robotics. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { RobotValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <RobotValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
