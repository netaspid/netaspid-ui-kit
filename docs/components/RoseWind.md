# RoseWind

The wind rose. `i` selects the period.

```tsx
import { RoseWind } from 'netaspid-ui-kit'

export const example = (
  <RoseWind
    label={"Direction"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
