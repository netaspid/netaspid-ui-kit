# AlertTimeline

The history of the operation. `onChange` reports the local control state.

```tsx
import { AlertTimeline } from 'netaspid-ui-kit'

export const example = (
  <AlertTimeline
    label={"One hour"}
    options={["10","20","30","40","50"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
