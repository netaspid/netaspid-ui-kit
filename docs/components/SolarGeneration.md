# SolarGeneration

Panel generation. `onChange` reports the local control state.

```tsx
import { SolarGeneration } from 'netaspid-ui-kit'

export const example = (
  <SolarGeneration
    label={"One day"}
    options={["Produced","Spent"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
