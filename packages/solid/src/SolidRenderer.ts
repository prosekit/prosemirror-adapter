import type { JSX } from '@solidjs/web'
import { createComponent, createSignal, flush, For, getOwner } from 'solid-js'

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
  readonly render: () => JSX.Element
  readonly renderSolidRenderer: (renderer: SolidRenderer<unknown>) => void
  readonly removeSolidRenderer: (renderer: SolidRenderer<unknown>) => void
}

interface RendererListProps {
  each: SolidRenderer<unknown>[]
  children: (renderer: SolidRenderer<unknown>) => JSX.Element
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

  const render = (): JSX.Element => {
    return createComponent<RendererListProps>(For, {
      get each() {
        return renderers()
      },
      children: (renderer: SolidRenderer<unknown>) => renderer.render(),
    })
  }

  return { render, renderSolidRenderer, removeSolidRenderer }
}
