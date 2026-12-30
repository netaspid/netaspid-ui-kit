# HeroSplit

First screen with illustration. `onChange` reports the local control state.

```tsx
import { HeroSplit } from 'netaspid-ui-kit'

export const example = (
  <HeroSplit
    label={"City in your pocket"}
    options={["map"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
