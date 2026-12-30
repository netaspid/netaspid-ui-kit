# MeetReport

Export report / Negotiating. `k` selects the report fields. `onExport` receives a JSON file.

```tsx
import { MeetReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Meet",
  type: "slots",
  name: "Negotiating",
  ic: "users",
  names: ["Sphere","Hall 2","Cabinet 7"],
  stages: ["Available","In reserve","Booked"],
  measure: "Capacity",
  unit: "people.",
  base: 8,
  verb: "Book",
}

export const example = (
  <MeetReport
    profile={profile}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
