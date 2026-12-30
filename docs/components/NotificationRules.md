# NotificationRules

Notification rules. `onChange` reports the selected indices in `set`.

```tsx
import { NotificationRules } from 'netaspid-ui-kit'

export const example = (
  <NotificationRules
    label={"Channels"}
    options={["Mail","Push","Browser"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
