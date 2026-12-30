# CoursePair

Record comparison / Online learning. `i` and `k2` select the objects to compare.

```tsx
import { CoursePair, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Course",
  type: "slots",
  name: "Online learning",
  ic: "education",
  names: ["Design","Analytics","Languages"],
  stages: ["Set","Review","Recording"],
  measure: "Group",
  unit: "people.",
  base: 12,
  verb: "Enroll",
}

export const example = (
  <CoursePair
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
