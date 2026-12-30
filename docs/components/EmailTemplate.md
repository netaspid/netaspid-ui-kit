# EmailTemplate

Letter patterns. `onChange` reports the selected index in `i`.

```tsx
import { EmailTemplate } from 'netaspid-ui-kit'

export const example = (
  <EmailTemplate
    label={"Correspondence"}
    options={["Meeting","Proposal","Outcome"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
