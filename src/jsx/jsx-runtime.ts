import { renderJSX } from "./render";
import type { JSXChildren, JSXNode, RenderedNode } from "./types";

namespace JSX {
  // Set the attributes to allow any keys and very permissive values
  export type HTMLAttributes = Record<string, JSXNode | undefined> & JSXChildren;
  // Allow any HTML tag
  export type IntrinsicElements = Record<string, HTMLAttributes>;

  // Declare the shape of JSX rendering result
  // This is required so the return types of components can be inferred
  export type Element = RenderedNode;
}

// Export the main namespace
export type { JSX };

// Export factories
export const jsx = renderJSX;
export const jsxs = renderJSX;
export const jsxDEV = renderJSX;
