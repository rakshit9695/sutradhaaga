import type { MDXComponents } from "mdx/types";

// Global MDX component map. Journal/editorial prose is wrapped by
// `.prose-atelier` at the render site, so base elements stay semantic here.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
