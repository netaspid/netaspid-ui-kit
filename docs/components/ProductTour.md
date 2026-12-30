# ProductTour

Service tour. `vals` holds the current input values.

```tsx
import { ProductTour } from 'netaspid-ui-kit'

export const example = (
  <ProductTour
    label={"Start"}
    options={["Find out","Set up","Open"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
