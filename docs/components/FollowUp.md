# FollowUp

Time of contact. `onChange` reports the local control state.

```tsx
import { FollowUp } from 'netaspid-ui-kit'

export const example = (
  <FollowUp
    label={"Call"}
    options={["9:30","11:00","15:30","17:00"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
