# MarkdownPreview

Preview of markings. Use Markdown with the parameters below. Supply application data and handle the typed callback shown by MarkdownPreviewProps.

```tsx
import { MarkdownPreview } from 'netaspid-ui-kit'


export const example = <MarkdownPreview label="Project" defaultValue="# Guide" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |
| `prefix` | Optional | `ReactNode` |
| `name` | Optional | `string` |
| `required` | Optional | `boolean` |
| `validate` | Optional | `((text: string) => string \| undefined)` |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
