import { CoreNodeView, type CoreNodeViewSpec } from '@prosemirror-adapter/core'
import type { JSX } from '@solidjs/web'
import { createSignal, type Setter } from 'solid-js'

import type { SolidRenderer } from '../SolidRenderer'
import { renderPortal } from '../utils/renderPortal'

import type { NodeViewContext, NodeViewContextProps } from './nodeViewContext'
import { nodeViewContext } from './nodeViewContext'
import type { SolidNodeViewComponent } from './SolidNodeViewOptions'

/**
 * @internal
 */
export abstract class AbstractSolidNodeView<ComponentType>
  extends CoreNodeView<ComponentType>
  implements SolidRenderer<NodeViewContext>
{
  context: NodeViewContext

  protected setContext: Setter<NodeViewContextProps>

  constructor(spec: CoreNodeViewSpec<ComponentType>) {
    super(spec)
    const [context, setContext] = createSignal<NodeViewContextProps>(
      {
        contentRef: this.contentRef,
        view: this.view,
        getPos: this.getPos,
        setAttrs: this.setAttrs,
        node: this.node,
        selected: this.selected,
        decorations: this.decorations,
        innerDecorations: this.innerDecorations,
      },
      { ownedWrite: true },
    )

    this.context = context
    this.setContext = setContext
  }

  updateContext = () => {
    this.setContext((prev) => ({
      ...prev,
      node: this.node,
      selected: this.selected,
      decorations: this.decorations,
      innerDecorations: this.innerDecorations,
    }))
  }

  abstract render: () => JSX.Element
}

export class SolidNodeView
  extends AbstractSolidNodeView<SolidNodeViewComponent>
  implements SolidRenderer<NodeViewContext>
{
  render = (): JSX.Element => {
    return renderPortal(this.dom, nodeViewContext, this.context, this.component)
  }
}
