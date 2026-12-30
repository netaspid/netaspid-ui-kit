# ContentPriorityPicker

Priority / Editorial. `i` selects an object. `inner` holds the nested control state. `onNavigate` receives the destination identifier.

```tsx
import { ContentPriorityPicker, type DomainProfile } from 'netaspid-ui-kit'

const profile: DomainProfile = {
  code: "Content",
  type: "flow",
  name: "Editorial",
  ic: "book",
  names: ["Interview","Note","Longrid"],
  stages: ["Draft","Editing","Done"],
  measure: "Volume",
  unit: "wording",
  base: 820,
  verb: "Pass it on",
}

export const example = (
  <ContentPriorityPicker
    profile={profile}
    onAction={command => console.log(command)}
    onNavigate={target => console.log(target)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
