# CourseLookup

Item lookup / Online learning. `i` selects an object and its value.

```tsx
import { CourseLookup, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseLookup
    profile={profile}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
