# VideoPoster

Player screensaver. `onChange` reports the local control state.

```tsx
import { VideoPoster } from 'netaspid-ui-kit'

export const example = (
  <VideoPoster
    label={"Player"}
    options={["16∶9","4∶3","9∶16"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
