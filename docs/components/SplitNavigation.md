# SplitNavigation

Two-level navigation. `onChange` reports the local control state.

```tsx
import { SplitNavigation } from 'netaspid-ui-kit'

export const example = (
  <SplitNavigation
    label={"Project"}
    options={["Files","Meetings","Challenges"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
