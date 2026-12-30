# ContactConsent

Customer consent. `onChange` reports the selected indices in `set`.

```tsx
import { ContactConsent } from 'netaspid-ui-kit'

export const example = (
  <ContactConsent
    label={"Connection"}
    options={["Mail","Call","SMS"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
