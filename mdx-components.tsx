import type { MDXComponents } from "mdx/types";

// Required by @next/mdx in the App Router.
// Map MDX elements to components here if you want custom styling/behavior.
export function useMDXComponents(_components: MDXComponents): MDXComponents {
  return {
    ..._components,
  };
}