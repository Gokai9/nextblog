import { MDXComponents } from "mdx/types";

export const A: MDXComponents = {
  a: ({ children, ...props }) => {
    return (
      <a
        {...props}
        className="underline hover:text-primary transition-colors duration-200 ease-out motion-reduce:transition-none"
        target="_blank"
      >
        {children}
      </a>
    );
  },
};