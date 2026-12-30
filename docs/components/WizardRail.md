# WizardRail

Navigation of the master. `onChange` reports the local control state.

```tsx
import { WizardRail } from 'netaspid-ui-kit'

export const example = (
  <WizardRail
    label={"Usage"}
    options={["Selection","Parameters","Launch"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
