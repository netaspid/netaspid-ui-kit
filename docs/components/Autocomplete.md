# Autocomplete

A searchable dropdown that matches option labels and descriptions. `onChange` receives the selected key.

```tsx
import { Autocomplete } from 'netaspid-ui-kit'

export const example = <Autocomplete label="City" options={[{ value: 'msk', label: 'Moscow' }]}
  onChange={key => console.log(key)} />
```
