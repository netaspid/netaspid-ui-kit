# CourseRule

Selection rule / Online learning. `k` selects the comparison and `vals.sum` holds the threshold.

```tsx
import { CourseRule, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseRule
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
