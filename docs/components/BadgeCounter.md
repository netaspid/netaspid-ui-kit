# BadgeCounter

Indicator of quantity. `onChange` reports the local control state.

```tsx
import { BadgeCounter } from 'netaspid-ui-kit'

export const example = (
  <BadgeCounter
    label={"Updates"}
    options={["bell"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
