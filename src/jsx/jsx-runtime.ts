// https://dev.to/afl_ext/how-to-render-jsx-to-whatever-you-want-with-a-custom-jsx-renderer-cjk

import { renderJSX } from "./render";
import type { JSXChildren, JSXNode, RenderedNode } from "./types";

export type HTMLAttributes = Record<string, JSXNode | undefined> & JSXChildren;

export namespace JSX {
  // Set the attributes to allow any keys and very permissive values
  // Allow any HTML tag
  export type IntrinsicElements = Record<string, HTMLAttributes>;

  // Declare the shape of JSX rendering result
  // This is required so the return types of components can be inferred
  export type Element = RenderedNode;
}

// Export the main namespace
// export { JSX };

// Export factories
export const jsx = renderJSX;
export const jsxs = renderJSX;
export const jsxDEV = renderJSX;
