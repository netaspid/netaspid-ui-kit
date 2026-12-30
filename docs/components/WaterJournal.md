# WaterJournal

Route history / Water supply. `i` selects the final stage shown in the history.

```tsx
import { WaterJournal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Water",
  type: "watch",
  name: "Water supply",
  ic: "water",
  names: ["Entering 1","Section 2","Entering 3"],
  stages: ["Norma","Signal","Verified"],
  measure: "Expenditure",
  unit: "m³/h",
  base: 27,
  verb: "Mark",
}

export const example = (
  <WaterJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
