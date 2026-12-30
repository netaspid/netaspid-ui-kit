# RecruitRank

Ranking / Staff selection. `x` toggles the sort direction.

```tsx
import { RecruitRank, type DomainProfile } from 'netaspid-ui-kit'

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
  <RecruitRank
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
