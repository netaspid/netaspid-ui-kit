# FailoverSwitch

Active controller. `onChange` reports the selected index in `i`.

```tsx
import { FailoverSwitch } from 'netaspid-ui-kit'

export const example = (
  <FailoverSwitch
    label={"Group A"}
    options={["Node 1","Node 2"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
