import { CoreMarkView, type CoreMarkViewSpec } from '@prosemirror-adapter/core'
import type { JSX } from '@solidjs/web'
import { createSignal, type Setter } from 'solid-js'

import type { SolidRenderer } from '../SolidRenderer'
import { renderPortal } from '../utils/renderPortal'

import type { MarkViewContext, MarkViewContextProps } from './markViewContext'
import { markViewContext } from './markViewContext'
import type { SolidMarkViewComponent } from './SolidMarkViewOptions'

/**
 * @internal
 */
export abstract class AbstractSolidMarkView<ComponentType>
  extends CoreMarkView<ComponentType>
  implements SolidRenderer<MarkViewContext>
{
  context: MarkViewContext

  protected setContext: Setter<MarkViewContextProps>

  constructor(spec: CoreMarkViewSpec<ComponentType>) {
    super(spec)
    const [context, setContext] = createSignal<MarkViewContextProps>(
      {
        contentRef: this.contentRef,
        view: this.view,
        mark: this.mark,
      },
      { ownedWrite: true },
    )

    this.context = context
    this.setContext = setContext
  }

  updateContext = () => {
    this.setContext((prev) => ({
      ...prev,
      mark: this.mark,
    }))
  }

  abstract render: () => JSX.Element
}

export class SolidMarkView
  extends AbstractSolidMarkView<SolidMarkViewComponent>
  implements SolidRenderer<MarkViewContext>
{
  render = (): JSX.Element => {
    return renderPortal(this.dom, markViewContext, this.context, this.component)
  }
}
