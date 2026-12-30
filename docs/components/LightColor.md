# LightColor

The color of the lights. `onChange` reports the local control state.

```tsx
import { LightColor } from 'netaspid-ui-kit'

export const example = (
  <LightColor
    label={"Tape"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
