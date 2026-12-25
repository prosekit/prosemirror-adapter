import type { JSX } from '@solidjs/web'
import { createSignal, flush, getOwner, mapArray, type Accessor } from 'solid-js'

/**
 * @internal
 */
export interface SolidRenderer<Context> {
  context: Context
  render: () => JSX.Element
  updateContext: () => void
}

/**
 * @internal
 */
export interface SolidRendererResult {
  readonly render: () => Accessor<JSX.Element[]>
  readonly renderSolidRenderer: (renderer: SolidRenderer<unknown>) => void
  readonly removeSolidRenderer: (renderer: SolidRenderer<unknown>) => void
}

/**
 * @internal
 */
export function flushUpdates(): void {
  if (getOwner() === null) flush()
}

/**
 * @internal
 */
export function useSolidRenderer(): SolidRendererResult {
  const [renderers, setRenderers] = createSignal<SolidRenderer<unknown>[]>([], { ownedWrite: true })

  const renderSolidRenderer = (renderer: SolidRenderer<unknown>) => {
    setRenderers((prev) => (prev.includes(renderer) ? prev : [...prev, renderer]))
    flushUpdates()
  }

  const removeSolidRenderer = (renderer: SolidRenderer<unknown>) => {
    setRenderers((prev) => prev.filter((item) => item !== renderer))
  }

  const render = () => mapArray(renderers, (renderer) => renderer.render())

  return { render, renderSolidRenderer, removeSolidRenderer }
}
