# LocaleLookup

Item lookup / Translations. `i` selects an object and its value.

```tsx
import { LocaleLookup, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Locale",
  type: "review",
  name: "Translations",
  ic: "globe",
  names: ["Annex","Website","Reference"],
  stages: ["Text","A proofreading","Done"],
  measure: "Lines",
  unit: "pcs.",
  base: 420,
  verb: "Approval",
}

export const example = (
  <LocaleLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
