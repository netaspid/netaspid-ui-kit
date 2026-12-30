# AgroJournal

Route history / Greenhouses. `i` selects the final stage shown in the history.

```tsx
import { AgroJournal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Agro",
  type: "watch",
  name: "Greenhouses",
  ic: "humidity",
  names: ["Block 1","Sector A","Section 3"],
  stages: ["Norma","Attention","Verified"],
  measure: "Humidity",
  unit: "%",
  base: 52,
  verb: "Accept",
}

export const example = (
  <AgroJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
