# RobotMetric

Period indicator / Robotics. `i` selects the object and `k` selects the period.

```tsx
import { RobotMetric, type DomainProfile } from 'netaspid-ui-kit'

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
  <RobotMetric
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
