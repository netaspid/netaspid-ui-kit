# RepairResourceTimeline

Deadline / Repair of machinery. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { RepairResourceTimeline, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Repair",
  type: "flow",
  name: "Repair of machinery",
  ic: "maintenance",
  names: ["Laptop","Tablet","Monitor"],
  stages: ["Examination","Repairs","Pickup"],
  measure: "Labour costs",
  unit: "h",
  base: 4,
  verb: "Pass it on",
}

export const example = (
  <RepairResourceTimeline
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
