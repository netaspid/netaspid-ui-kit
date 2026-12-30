# LocalePair

Record comparison / Translations. `i` and `k2` select the objects to compare.

```tsx
import { LocalePair, type DomainProfile } from 'netaspid-ui-kit'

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
  <LocalePair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
