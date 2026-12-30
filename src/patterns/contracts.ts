import type { DomainProfile, GridRecord, PatternProps } from './Pattern'
import type { ControlState, GridState, SceneStates, WorkflowState } from './model'

export type { GridState, ControlState, WorkflowState } from './model'

/** Commands emitted by interactive controls. */
export interface ActionProps {
  /** Receives the activated command, including its item index when present. */
  onAction?: PatternProps['onAction']
}

/** Callbacks for links and file output. */
export interface NavigationProps {
  /** Receives the local destination identifier. */
  onNavigate?: PatternProps['onNavigate']
}

/** File output from reports and data views. */
export interface ExportProps {
  /** Receives the file name, MIME type and serialized content. */
  onExport?: PatternProps['onExport']
}

/** Local state and event handlers for an interactive view. */
export interface StateProps<State extends object> extends ActionProps {
  /** Initial values merged into the local state at mount time. */
  initialState?: Partial<State>
  /** Snapshot after a click, input, selection or submission. */
  onChange?: (state: State) => void
}

export interface RecordProps extends StateProps<GridState> {
  /** Records with unique identifiers. An empty array displays the empty state. */
  rows?: readonly GridRecord[]
}

/** Domain-specific state and process configuration. */
export interface ProfileProps<State extends object> extends StateProps<State> {
  /** Domain configuration with three object names and three stages. */
  profile: DomainProfile
}

export interface SeriesProps {
  /** Read and write series with equal lengths and at least two finite values each. */
  series?: PatternProps['series']
}

export interface PromotionProps {
  /** Discount code and percentage from 0 to 100. */
  promotion?: PatternProps['promotion']
}

export interface LabelProps {
  /** Visible label. The component supplies its default text. */
  label?: string
}

export interface OptionProps {
  /** Ordered values for the control. */
  options?: readonly string[]
}

export type SceneProps<K extends keyof SceneStates> = StateProps<SceneStates[K]>
export type WorkflowProps = ProfileProps<WorkflowState>
export type CompositionProps = ProfileProps<ControlState>
export type ControlProps = StateProps<ControlState>
export type WidgetProps = StateProps<Record<string, unknown>>
