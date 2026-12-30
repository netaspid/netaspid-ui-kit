# RecruitRule

Selection rule / Staff selection. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { RecruitRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <RecruitRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
