# BreadcrumbOverflow

The Curved Path. `onChange` reports the local control state.

```tsx
import { BreadcrumbOverflow } from 'netaspid-ui-kit'

export const example = (
  <BreadcrumbOverflow
    label={"Disc"}
    options={["Team","Projects","Cases","Spring","April"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
