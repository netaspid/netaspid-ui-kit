# ColorSwatch

Color pattern. `onChange` reports the local control state.

```tsx
import { ColorSwatch } from 'netaspid-ui-kit'

export const example = (
  <ColorSwatch
    label={"Accent"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
