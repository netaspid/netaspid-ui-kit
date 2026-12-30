# ResourceTimeline

Reservations. `onChange` reports the local control state.

```tsx
import { ResourceTimeline } from 'netaspid-ui-kit'

export const example = (
  <ResourceTimeline
    label={"Cabinet"}
    options={["9","10","11","12","13"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
