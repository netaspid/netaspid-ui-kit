# RecruitTransfer

Ownership transfer / Staff selection. `x` marks transfer to the next owner.

```tsx
import { RecruitTransfer, type DomainProfile } from 'netaspid-ui-kit'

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
  <RecruitTransfer
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
