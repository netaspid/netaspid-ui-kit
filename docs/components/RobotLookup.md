# RobotLookup

Item lookup / Robotics. `i` selects an object and its value.

```tsx
import { RobotLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <RobotLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
