# SearchTokens

Token request. `vals` holds the current input values.

```tsx
import { SearchTokens } from 'netaspid-ui-kit'

export const example = (
  <SearchTokens
    label={"Challenges"}
    options={["Project Lighthouse","Mine","Urgently"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
