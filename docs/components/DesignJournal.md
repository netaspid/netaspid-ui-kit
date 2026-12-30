# DesignJournal

Route history / Designing. `i` selects the final stage shown in the history.

```tsx
import { DesignJournal, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Design",
  type: "review",
  name: "Designing",
  ic: "geometry",
  names: ["Plan","Facade","Cut"],
  stages: ["Sketch","Review","Approved"],
  measure: "Leafs",
  unit: "pcs.",
  base: 16,
  verb: "Agree",
}

export const example = (
  <DesignJournal
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
