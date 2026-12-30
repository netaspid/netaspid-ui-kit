# DisplayLayout

Setting up displays. `onChange` reports the local control state.

```tsx
import { DisplayLayout } from 'netaspid-ui-kit'

export const example = (
  <DisplayLayout
    label={"Main monitor"}
    options={["01","02","03"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
