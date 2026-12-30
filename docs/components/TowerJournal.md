# TowerJournal

Route history / Telecom. `i` selects the final stage shown in the history.

```tsx
import { TowerJournal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Tower",
  type: "watch",
  name: "Telecom",
  ic: "signal",
  names: ["Point 8","Sector A","Sector B"],
  stages: ["Norma","Signal","Verified"],
  measure: "Delay",
  unit: "ms",
  base: 30,
  verb: "Accept",
}

export const example = (
  <TowerJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
