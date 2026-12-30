# CourseThreshold

Threshold check / Online learning. `vals.sum` sets the threshold for highlighting values.

```tsx
import { CourseThreshold, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseThreshold
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
