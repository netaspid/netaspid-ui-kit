# LocaleValueField

Baseline deviation / Translations. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { LocaleValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <LocaleValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
