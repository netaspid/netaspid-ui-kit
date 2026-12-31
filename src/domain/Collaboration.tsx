import { Button } from '../base/actions/Button'
import { CheckGroup, Segments, SingleChoice, Steps, Suggestion, ToggleList } from '../controls/Choices'
import { Subject } from './Selection'
import type { Nested, NestedListProps, NestedToggleProps } from './types'
import { useSelection } from './useSelection'

export function PriorityPicker(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Priority" navigate={props.onNavigate}>
      {() => (
        <Segments
          label={m.t('Priority')}
          options={props.options ?? []}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function Team(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Team" navigate={props.onNavigate}>
      {(r) => (
        <SingleChoice
          label={m.t('Owner')}
          options={props.options ?? m.profile.owners ?? []}
          value={m.detail || r.owner}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function FormStepper(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Stage" navigate={props.onNavigate}>
      {(r) => (
        <Steps
          label={m.t('Stage')}
          options={props.options ?? m.profile.stages}
          value={m.detail || r.stage}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function DiffViewer(props: NestedToggleProps) {
  const m = useSelection(props, false)
  return (
    <Subject model={m} title="Difference" navigate={props.onNavigate}>
      {(r) => (
        <>
          <del>{m.format(r.amount)}</del> <ins>{m.format(r.proposed)}</ins>
          <Button aria-pressed={m.detail} onClick={() => m.change(!m.detail)}>
            {m.detail ? m.t('Undo') : m.profile.verb}
          </Button>
        </>
      )}
    </Subject>
  )
}

export function TriStateCheckbox(props: NestedListProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Review" navigate={props.onNavigate}>
      {() => (
        <CheckGroup
          label={m.t('Check')}
          options={props.options ?? m.profile.stages}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function Mentions(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Mention" navigate={props.onNavigate}>
      {() => (
        <Suggestion
          label={m.t('Message')}
          options={props.options ?? m.profile.owners ?? []}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function ConfirmButton(props: NestedToggleProps) {
  const m = useSelection(props, false)
  return (
    <Subject model={m} title="Confirmation" navigate={props.onNavigate}>
      {(r) => (
        <Button aria-pressed={m.detail} onClick={() => m.change(!m.detail)}>
          {m.detail ? m.t('Undo') : m.profile.verb} {r.name}
        </Button>
      )}
    </Subject>
  )
}

export function RichTextToolbar(props: NestedListProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Formatting" navigate={props.onNavigate}>
      {() => (
        <ToggleList
          label={m.t('Formatting')}
          options={props.options ?? ['Bold', 'Italic', 'Underline'].map((key) => m.t(key))}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function ToggleGroup(props: NestedListProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Signals" navigate={props.onNavigate}>
      {() => (
        <ToggleList
          label={m.t('Channels')}
          options={props.options ?? []}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}
