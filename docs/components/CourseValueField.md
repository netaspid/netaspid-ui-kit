# CourseValueField

Baseline deviation / Online learning. `vals.sum` holds the entered value for comparison with the baseline.

```tsx
import { CourseValueField, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseValueField
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
