import type { RenderView } from './Pattern'

export const renderRecord: RenderView = (runtime, name, large) => runtime.widgets.renderRecords(name, large)
export const renderControl: RenderView = (runtime, name, large) => runtime.inputs.renderPreset(name, large, 'control')
export const renderComposition: RenderView = (runtime, name, large) => runtime.inputs.renderPreset(name, large, 'composition')
export const renderGraph: RenderView = (runtime, name, large) => runtime.inputs.renderPreset(name, large, 'graph')
export const renderChart: RenderView = (runtime, name, large) => runtime.charts.charts(name, large)
export const renderEquipment: RenderView = (runtime, name) => runtime.equipment.hardware(name)
export const renderPanel: RenderView = (runtime, name, large) => runtime.panels.complexWidget(name, large)
export const renderSection: RenderView = (runtime, name) => runtime.sections.domainWidget(name)
export const renderCard: RenderView = (runtime, name) => runtime.cards.fragment(name)
export const renderBasic: RenderView = (runtime, name) => runtime.widgets.renderBasic(name)
export const renderScene: RenderView = (runtime, name) => runtime.scenes.renderScene(
  runtime.surface.descriptor.story ? 'workflow' : name as keyof import('./model').SceneStates,
)
