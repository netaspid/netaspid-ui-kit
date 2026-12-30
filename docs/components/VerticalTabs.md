# VerticalTabs

Vertical tabs. `onChange` reports the local control state.

```tsx
import { VerticalTabs } from 'netaspid-ui-kit'

export const example = (
  <VerticalTabs
    label={"Profile"}
    options={["Team","Devices","Subscription"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
