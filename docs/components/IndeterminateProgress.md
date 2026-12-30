# IndeterminateProgress

Indefinite duration. `onAction` reports the command. `x` tracks activation.

```tsx
import { IndeterminateProgress } from 'netaspid-ui-kit'

export const example = (
  <IndeterminateProgress
    label={"Look for updates"}
    options={["search"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
