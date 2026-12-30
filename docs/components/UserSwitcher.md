# UserSwitcher

Switch user. `onChange` reports the selected index in `i`.

```tsx
import { UserSwitcher } from 'netaspid-ui-kit'

export const example = (
  <UserSwitcher
    label={"Account"}
    options={["Mira Lee","Jan Serov","Guest"]}
    onChange={state => console.log(state)}
  />
)
```
