# ToggleGroup

Group of flags. `onChange` reports the selected indices in `set`.

```tsx
import { ToggleGroup } from 'netaspid-ui-kit'

export const example = (
  <ToggleGroup
    label={"Channels"}
    options={["Mail","Chat","SMS"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
