# ReactionBar

Reactions. `onChange` reports the selected indices in `set`.

```tsx
import { ReactionBar } from 'netaspid-ui-kit'

export const example = (
  <ReactionBar
    label={"Answer"}
    options={["Za","Discuss","Later"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
