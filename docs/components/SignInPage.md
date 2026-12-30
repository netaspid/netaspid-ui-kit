# SignInPage

Entrance to the annex. `vals` holds the current input values.

```tsx
import { SignInPage } from 'netaspid-ui-kit'

export const example = (
  <SignInPage
    label={"Working area"}
    options={["Address","Code","Entrance"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
