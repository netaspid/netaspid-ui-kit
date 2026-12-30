# CourseOwner

Assignee selection / Online learning. `person` identifies the assignee. `x` confirms assignment.

```tsx
import { CourseOwner, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseOwner
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
