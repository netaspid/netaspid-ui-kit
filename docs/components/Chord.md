# Chord

Circular connections. `i` selects the period.

```tsx
import { Chord } from 'netaspid-ui-kit'

export const example = (
  <Chord
    label={"Transitions"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
