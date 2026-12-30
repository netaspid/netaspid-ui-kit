# GarageWeekdayPicker

Recurrence / Autoservice. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { GarageWeekdayPicker, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Garage",
  type: "slots",
  name: "Autoservice",
  ic: "maintenance",
  names: ["Box A","Box B","Lift"],
  stages: ["Available","Waiting","Busy"],
  measure: "Normal clock",
  unit: "h",
  base: 3,
  verb: "Designate",
}

export const example = (
  <GarageWeekdayPicker
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
