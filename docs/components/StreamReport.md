# StreamReport

Export report / Streaming. `k` selects the report fields. `onExport` receives a JSON file.

```tsx
import { StreamReport, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Stream",
  type: "watch",
  name: "Streaming",
  ic: "broadcast",
  names: ["Ether","Webinar","Lecture"],
  stages: ["Ether","Signal","Verified"],
  measure: "Audience",
  unit: "people.",
  base: 2170,
  verb: "Accept",
}

export const example = (
  <StreamReport
    profile={profile}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
