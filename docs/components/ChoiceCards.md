# ChoiceCards

Choice cards. `onChange` reports the selected index in `i`.

```tsx
import { ChoiceCards } from 'netaspid-ui-kit'

export const example = (
  <ChoiceCards
    label={"Visibility"}
    options={["Team","All","Just me"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
