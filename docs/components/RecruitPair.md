# RecruitPair

Record comparison / Staff selection. `i` and `k2` select the objects to compare.

```tsx
import { RecruitPair, type DomainProfile } from 'netaspid-ui-kit'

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
  <RecruitPair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
