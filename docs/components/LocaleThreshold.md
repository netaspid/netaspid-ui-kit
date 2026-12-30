# LocaleThreshold

Threshold check / Translations. `vals.sum` sets the threshold for highlighting values.

```tsx
import { LocaleThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <LocaleThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
