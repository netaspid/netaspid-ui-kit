# CounterButton

Counter button. `onChange` reports the quantity in `q`.

```tsx
import { CounterButton } from 'netaspid-ui-kit'

export const example = (
  <CounterButton
    label={"In a selection"}
    options={["bookmark"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
