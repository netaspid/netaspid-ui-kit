# RecruitValueField

Baseline deviation / Staff selection. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { RecruitValueField, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Recruit",
  type: "flow",
  name: "Staff selection",
  ic: "badge-id",
  names: ["Analyst","Engineer","Designer"],
  stages: ["Questionnaire","Meeting","Offer"],
  measure: "Responses",
  unit: "people.",
  base: 46,
  verb: "Translate",
}

export const example = (
  <RecruitValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
