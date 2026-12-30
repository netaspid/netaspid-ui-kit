# ProposalWizard

Commercial offer. `vals` holds the current input values.

```tsx
import { ProposalWizard } from 'netaspid-ui-kit'

export const example = (
  <ProposalWizard
    label={"New document"}
    options={["Client","Service","Done"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
