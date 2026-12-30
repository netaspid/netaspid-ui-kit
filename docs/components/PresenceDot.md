# PresenceDot

Presence. `onChange` reports the local control state.

```tsx
import { PresenceDot } from 'netaspid-ui-kit'

export const example = (
  <PresenceDot
    label={"Anna Belova"}
    options={["Contact me","Busy","Moved"]}
    onChange={state => console.log(state)}
  />
)
```
