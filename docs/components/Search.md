# Search

A labeled Input with a search icon and native search type. Read the text from `event.target.value` in the change handler to filter application data.

[Props and types](../../src/Search.tsx)

## Usage

```tsx
import { Search } from 'netaspid-ui-kit'

export const example = <Search label="Search" onChange={event => console.log(event.target.value)} />
```
