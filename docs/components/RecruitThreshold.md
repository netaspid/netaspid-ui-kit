# RecruitThreshold

Threshold check / Staff selection. `vals.sum` sets the threshold for highlighting values.

```tsx
import { RecruitThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <RecruitThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
