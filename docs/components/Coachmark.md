# Coachmark

Teaching clue. `onChange` reports the local control state.

```tsx
import { Coachmark } from 'netaspid-ui-kit'

export const example = (
  <Coachmark
    label={"Save the view"}
    options={["bookmark"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
