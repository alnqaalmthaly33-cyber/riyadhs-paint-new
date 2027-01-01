import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

/** Hash-based internal navigation (works on GitHub Pages and inside Bolt preview). */
export function Link({ to, children, ...rest }: LinkProps) {
  const href = to === '/' ? '#/' : `#${to}`;
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
