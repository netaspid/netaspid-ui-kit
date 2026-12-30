# LocaleMetric

Period indicator / Translations. `i` selects the object and `k` selects the period.

```tsx
import { LocaleMetric, type DomainProfile } from 'netaspid-ui-kit'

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
  <LocaleMetric
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
