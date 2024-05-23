export class RenderedNode {
  public constructor(public readonly string: string) {}

  toString() {
    return this.string;
  }
}

interface RawContentNode {
  htmlContent: string;
}

export type FunctionComponent = (props: Record<string, unknown>) => RenderedNode;

export type JSXNode =
  | RenderedNode
  | RawContentNode
  | (() => JSXNode)
  | boolean
  | number
  | bigint
  | string
  | null
  | undefined;

export interface JSXChildren {
  children?: JSXNode | JSXNode[] | undefined;
}
