# TourSteps

Product tour. `vals` holds the current input values.

```tsx
import { TourSteps } from 'netaspid-ui-kit'

export const example = (
  <TourSteps
    label={"First launch"}
    options={["Project","Team","Done"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
