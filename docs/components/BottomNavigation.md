# BottomNavigation

Lower navigation. `onChange` reports the local control state.

```tsx
import { BottomNavigation } from 'netaspid-ui-kit'

export const example = (
  <BottomNavigation
    label={"Working area"}
    options={["home","search","heart","user"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
