# ContentProjection

Period forecast / Editorial. `q` sets the number of periods used to calculate the forecast.

```tsx
import { ContentProjection, type DomainProfile } from 'netaspid-ui-kit'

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
  <ContentProjection
    profile={profile}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.i, state.k)}
  />
)
```
