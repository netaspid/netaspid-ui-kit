# Button

Native button with a label, variant, size and optional icon. Loading preserves focus and blocks repeat activation. Use `type="submit"` for form submission.

```tsx
import { Button, type ButtonProps } from 'netaspid-ui-kit'

type SaveButtonProps = {
  saving: boolean
  onSave: NonNullable<ButtonProps['onClick']>
}

export function SaveButton({ saving, onSave }: SaveButtonProps) {
  return (
    <Button loading={saving} onClick={onSave}>
      Save
    </Button>
  )
}
```
