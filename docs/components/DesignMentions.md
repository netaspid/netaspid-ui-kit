# DesignMentions

Editing / Designing. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { DesignMentions, type DomainProfile } from 'netaspid-ui-kit'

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
  <DesignMentions
    profile={profile}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
