# GradientStops

Color dots. `onChange` reports the local control state.

```tsx
import { GradientStops } from 'netaspid-ui-kit'

export const example = (
  <GradientStops
    label={"Combination"}
    options={["Indigo","Lyme","Copper"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
