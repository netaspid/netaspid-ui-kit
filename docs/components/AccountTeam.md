# AccountTeam

Client team. `onChange` reports the selected index in `i`.

```tsx
import { AccountTeam } from 'netaspid-ui-kit'

export const example = (
  <AccountTeam
    label={"Accompanyment"}
    options={["Vera Lee","Peter Somov","Mira Snowy"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
