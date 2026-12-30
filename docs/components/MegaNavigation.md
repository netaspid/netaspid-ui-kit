# MegaNavigation

Big menu. `onChange` reports the selected index in `i`.

```tsx
import { MegaNavigation } from 'netaspid-ui-kit'

export const example = (
  <MegaNavigation
    label={"Catalogue"}
    options={["Decisions","Cases","Prices","Contacts"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
