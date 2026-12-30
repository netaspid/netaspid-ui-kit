# CourseScene

Recruitment of a group for the course. `ix` selects the object. `track` records actions and `done` marks completion.

```tsx
import { CourseScene, type DomainProfile } from 'netaspid-ui-kit'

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
  <CourseScene
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.ix, state.track)}
  />
)
```
