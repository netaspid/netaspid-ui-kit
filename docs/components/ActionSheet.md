# ActionSheet

Action panel. `onChange` reports the selected index in `i`.

```tsx
import { ActionSheet } from 'netaspid-ui-kit'

export const example = (
  <ActionSheet
    label={"Investment"}
    options={["Open","Rename","Archive"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
