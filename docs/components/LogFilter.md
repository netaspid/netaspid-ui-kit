# LogFilter

Log filter. `vals` holds the current input values.

```tsx
import { LogFilter } from 'netaspid-ui-kit'

export const example = (
  <LogFilter
    label={"Flow"}
    options={["ERROR","web-2","prod"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
