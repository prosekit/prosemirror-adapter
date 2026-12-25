import { useNodeViewContext } from '@prosemirror-adapter/solid'
import { dynamic } from '@solidjs/web'

export function Heading() {
  const context = useNodeViewContext()
  const Tag = dynamic(() => `h${context().node.attrs.level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')

  return <Tag ref={context().contentRef} />
}
