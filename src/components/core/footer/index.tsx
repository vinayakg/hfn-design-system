import { Container } from '@/components/shared/Container';
import { SmartLink } from '@/components/shared/SmartLink';
import React, { forwardRef, useMemo, ForwardedRef } from 'react';
import type { ContainerProps } from '@/components/shared/Container';

export type menuItem = {
  icon?: {
    url: string;
    alternativeText?: string;
  };
  text: string;
  url: string;
  newTab: boolean | null;
};

export type footerMenu = {
  title: string;
  menuItem: menuItem[];
};

export type socialMenu = {
  title: string;
  menuItem: menuItem[];
  menuPosition?: 'right' | 'left' | null;
};

export interface FooterProps {
  data: {
    playStoreUrl: string;
    appStoreUrl: string;
    copyRightText: string;
    termsLink: string | null;
    privacyLink: string | null;
    footerLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    playStoreLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    appStoreLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    footerMenus: footerMenu[];
    socialMenu?: socialMenu;
  };
  containerSize?: ContainerProps['size'];
}

export const Footer = forwardRef<HTMLDivElement, FooterProps>(
  ({ data, containerSize = 'lg' }, ref: ForwardedRef<HTMLDivElement>) => {
    const {
      footerLogo,
      playStoreLogo,
      appStoreLogo,
      playStoreUrl,
      appStoreUrl,
      copyRightText,
      footerMenus,
      socialMenu,
      termsLink,
      privacyLink,
    } = data;
    // Group menus (already flat, no .data needed)
    const groupedFooterItems = useMemo(() => {
      return footerMenus?.map((section) => ({
        title: section.title,
        items: section.menuItem || [],
      }));
    }, [footerMenus]);

    const leftSideGridClass =
      groupedFooterItems?.length > 3
        ? 'col-span-full md:col-span-3 mb-8 md:mb-0'
        : 'hfn-grid-col-12 hfn-grid-col-md-4 mb-8 md:mb-0';
    const rightSideGridClass =
      groupedFooterItems?.length > 3
        ? 'col-span-full md:col-span-9 flex flex-wrap gap-3 sm:gap-6 sm:justify-center'
        : 'col-span-12 md:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-12';

    return (
      <footer ref={ref}>
        <div className="bg-[#0F172A] text-white hfn-container-grid">
          <Container size={containerSize} className="hfn-py-12">
            <div className="hfn-row">
              {/* ── Left Column ── */}
              <div className={leftSideGridClass}>
                {footerLogo?.url && (
                  <img
                    src={footerLogo.url}
                    alt={footerLogo.alternativeText || 'Heartfulness Logo'}
                    width={footerLogo.width}
                    height={footerLogo.height}
                    className="mb-6"
                  />
                )}

                {/* App store / Play store */}
                <div className="flex gap-4 mb-8">
                  {playStoreLogo?.url && (
                    <SmartLink href={playStoreUrl || '#'} newTab>
                      <img
                        src={playStoreLogo.url}
                        alt={playStoreLogo.alternativeText || 'Playstore Logo'}
                        width={120}
                        height={40}
                      />
                    </SmartLink>
                  )}
                  {appStoreLogo?.url && (
                    <SmartLink href={appStoreUrl || '#'} newTab>
                      <img
                        src={appStoreLogo.url}
                        alt={appStoreLogo.alternativeText || 'AppStore Logo'}
                        width={120}
                        height={40}
                      />
                    </SmartLink>
                  )}
                </div>

                {/* Social Menu */}
                {!!socialMenu && socialMenu?.menuPosition === 'left' && (
                  <div>
                    <h3 className="font-bold mb-4">{socialMenu.title}</h3>
                    <div className="flex gap-3">
                      {socialMenu.menuItem.map((item, index) => (
                        <div key={index}>
                          <SmartLink
                            href={item.url || '#'}
                            newTab={!!item.newTab}
                            className="items-center gap-2"
                          >
                            {item.icon?.url && (
                              <img
                                src={item.icon.url}
                                alt={item.icon.alternativeText || 'social icon'}
                                className="w-6 h-6 hfn-mx-auto"
                              />
                            )}
                            <span className="text-white text-[12px]">
                              {item.text}
                            </span>
                          </SmartLink>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ── Right Columns ── */}
              <div className={rightSideGridClass}>
                {groupedFooterItems.map((section, idx) => (
                  <div key={idx} className="hfn-p-2">
                    <h3 className="font-medium mb-4">{section.title}</h3>
                    <ul className="space-y-2 text-sm text-[#d1d5db]">
                      {section.items.map((link, idx) => (
                        <li key={idx} className="sm:break-normal break-words">
                          <SmartLink
                            href={link.url || '#'}
                            newTab={!!link.newTab}
                            className="hover:text-white"
                          >
                            {link.text}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {(!!socialMenu && socialMenu?.menuPosition === 'right') ||
                  (!socialMenu?.menuPosition && (
                    <div className="hfn-p-2">
                      <h3 className="font-medium mb-4">{socialMenu.title}</h3>
                      <ul className="space-y-2 text-sm text-[#d1d5db]">
                        {socialMenu.menuItem.map((item, index) => (
                          <li key={index} className="flex items-center">
                            <SmartLink
                              href={item.url || '#'}
                              newTab={!!item.newTab}
                              className="h-6 w-6 flex items-center"
                            >
                              {item.icon?.url && (
                                <img
                                  src={item.icon.url}
                                  alt={
                                    item.icon.alternativeText || 'social icon'
                                  }
                                  className="w-6 h-6"
                                />
                              )}
                              <span className="hfn-ml-3">{item.text}</span>
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>
          </Container>
        </div>
        {/* ── Bottom Bar ── */}
        <div className="bg-[#000] text-white hfn-container-grid">
          <Container
            size={containerSize}
            className="hfn-p-6 flex flex-col sm:flex-row justify-between items-center"
          >
            <p className="text-sm mb-4 sm:mb-0">{copyRightText}</p>
            <div className="flex gap-6 text-sm">
              <SmartLink href={termsLink || '#'}>Terms of use</SmartLink>
              <SmartLink href={privacyLink || '#'}>Privacy</SmartLink>
            </div>
          </Container>
        </div>
      </footer>
    );
  }
);

Footer.displayName = 'HFNFooter';
