// components/SmartLink.tsx
import React from 'react';

export interface SmartLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  newTab?: boolean;
}

const isExternal = (href: string): boolean => {
  return /^(https?:)?\/\//.test(href) || href.startsWith('mailto:');
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-require-imports
let NextLink: any = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  // NextLink = require('next/link').default;
} catch {
  NextLink = null;
}

export const SmartLink: React.FC<SmartLinkProps> = ({
  href,
  children,
  target,
  rel,
  newTab = false,
  ...rest
}) => {
  const external = isExternal(href);
  const finalTarget = newTab ? '_blank' : target;
  const finalRel = newTab ? 'noopener noreferrer' : rel;

  // Use <a> for external links or if Next.js not available
  if (external || !NextLink) {
    return (
      <a href={href} target={finalTarget} rel={finalRel} {...rest}>
        {children}
      </a>
    );
  }

  // Internal link with Next.js <Link>
  return (
    <NextLink href={href} passHref legacyBehavior>
      <a target={finalTarget} rel={finalRel} {...rest}>
        {children}
      </a>
    </NextLink>
  );
};
