# CompanyTree

Client structure. `onChange` reports the local control state.

```tsx
import { CompanyTree } from 'netaspid-ui-kit'

export const example = (
  <CompanyTree
    label={"Group"}
    options={["Holding","Retail","Logistics","Media"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
