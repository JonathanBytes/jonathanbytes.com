import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Markdown images sit inside the article body, so don't let React preload them.
    img: (props) => (
      // biome-ignore lint/performance/noImgElement: remote markdown images of unknown size
      // biome-ignore lint/a11y/useAltText: alt comes from the markdown source via props
      <img loading="lazy" decoding="async" {...props} />
    ),
    ...components,
  };
}
