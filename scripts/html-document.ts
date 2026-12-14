import { selectAll, selectOne } from 'css-select';
import { parse } from 'parse5';
import { adapter, type Htmlparser2TreeAdapterMap } from 'parse5-htmlparser2-tree-adapter';

type ChildNode = Htmlparser2TreeAdapterMap['childNode'];
type Element = Htmlparser2TreeAdapterMap['element'];

export function parseHtml(html: string) {
  const { children } = parse(html, { treeAdapter: adapter });
  return {
    first: (selector: string) => selectOne<ChildNode, Element>(selector, children),
    all: (selector: string) => selectAll<ChildNode, Element>(selector, children),
  };
}
