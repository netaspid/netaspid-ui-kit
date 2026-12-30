# TriStateCheckbox

Three-position flag. `onChange` reports the selected indices in `set`.

```tsx
import { TriStateCheckbox } from 'netaspid-ui-kit'

export const example = (
  <TriStateCheckbox
    label={"Access to departments"}
    options={["North","East","Centre"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
