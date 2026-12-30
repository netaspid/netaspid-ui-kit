# StrokeScale

Line thickness. `onChange` reports the local control state.

```tsx
import { StrokeScale } from 'netaspid-ui-kit'

export const example = (
  <StrokeScale
    label={"Stroke"}
    options={["1","2","3","4"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
