# AlertRouting

Alert channels. `onChange` reports the selected indices in `set`.

```tsx
import { AlertRouting } from 'netaspid-ui-kit'

export const example = (
  <AlertRouting
    label={"On duty"}
    options={["Chat","Mail","SMS"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
