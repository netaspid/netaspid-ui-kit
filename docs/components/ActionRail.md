# ActionRail

Vertical panel. `onChange` reports the selected index in `i`.

```tsx
import { ActionRail } from 'netaspid-ui-kit'

export const example = (
  <ActionRail
    label={"Tools"}
    options={["cursor","type","shapes","comment"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
