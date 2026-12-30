# LedgerDiff

Verification of wiring. `onChange` reports the local control state.

```tsx
import { LedgerDiff } from 'netaspid-ui-kit'

export const example = (
  <LedgerDiff
    label={"Balance"}
    options={["8460","8610"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
