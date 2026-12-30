# CourseShare

Metric breakdown / Online learning. `i` selects the object whose share appears as a percentage.

```tsx
import { CourseShare, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseShare
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
