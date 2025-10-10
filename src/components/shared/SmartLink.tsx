// components/SmartLink.tsx
import React, { ComponentType } from 'react';

export interface SmartLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  /**
   * If you pass a custom Link component (eg. Next.js’s Link),
   * this component must accept these props and render an <a> under the hood.
   */
  LinkComponent?: ComponentType<LinkComponentProps>;
  newTab?: boolean;
}

export type LinkComponentProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

/** very similar to your regex, detects `http://`, `https://`, `//` or `mailto:` */
const isExternal = (href: string): boolean =>
  /^(https?:)?\/\//.test(href) || href.startsWith('mailto:');

export const SmartLink: React.FC<SmartLinkProps> = (props) => {
  const {
    href,
    children,
    newTab = false,
    LinkComponent,
    target,
    rel,
    ...rest
  } = props;
  const external = isExternal(href);
  const finalTarget = newTab ? '_blank' : target;
  const finalRel = newTab ? 'noopener noreferrer' : rel;

  // Always spread rest onto the anchor
  if (external || !LinkComponent) {
    return (
      <a href={href} target={finalTarget} rel={finalRel} {...rest}>
        {children}
      </a>
    );
  }

  // Internal link via custom LinkComponent (e.g. Next.js Link)
  // We assume LinkComponent will render an <a> for us, so we pass
  // all the anchor props to it directly.
  return (
    <LinkComponent href={href} target={finalTarget} rel={finalRel} {...rest}>
      {children}
    </LinkComponent>
  );
};
