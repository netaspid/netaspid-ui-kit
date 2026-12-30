# LocaleRule

Selection rule / Translations. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { LocaleRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <LocaleRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
