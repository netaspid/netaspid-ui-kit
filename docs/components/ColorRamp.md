# ColorRamp

Tone scale. `onChange` reports the local control state.

```tsx
import { ColorRamp } from 'netaspid-ui-kit'

export const example = (
  <ColorRamp
    label={"Indigo"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
