# HistoryMenu

History of transitions. `onChange` reports the selected index in `i`.

```tsx
import { HistoryMenu } from 'netaspid-ui-kit'

export const example = (
  <HistoryMenu
    label={"Recently"}
    options={["Summary","Contacts","Handbook"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
