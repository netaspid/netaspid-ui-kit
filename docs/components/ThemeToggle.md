# ThemeToggle

Choosing appearance. `onChange` reports the selected index in `i`.

```tsx
import { ThemeToggle } from 'netaspid-ui-kit'

export const example = (
  <ThemeToggle
    label={"Preview"}
    options={["Day","Evening","Night"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
