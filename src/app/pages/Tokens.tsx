import React from 'react';
import { HFNCard } from '@/index';
import { tokensData } from '../data/tokens.data';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';

function Tokens() {
  const storybookUrl = import.meta.env.VITE_STORYBOOK_URL;
  const breadCrumbItems: Array<BreadcrumbItem> = [
    {
      href: '/',
      icon: 'home',
      iconSize: 18,
      title: 'Home',
    },
    {
      active: true,
      iconSize: 18,
      title: 'Tokens',
    },
  ];

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Tokens</h3>
        <p className="hfn-text-normal hfn-display-4-sm border-b py-4 mb-12">
          Design tokens are name and value pairings that represent small,
          repeatable design decisions.
        </p>
      </div>

      <div className="hfn-container-grid ">
        <div className="hfn-row">
          {tokensData?.map((token) => (
            <div key={token?.id} className="hfn-grid-col-12 hfn-grid-col-md-4">
              <a target="_blank" href={`${storybookUrl}${token?.route}`}>
                <HFNCard
                  className="shadow hover:!shadow-lg hfn-text-normal"
                  contentPosition="bottom"
                  description={token?.description}
                  imageAlt={token?.imageAlt}
                  imageSrc={token?.imageSrc}
                  title={token?.title}
                  cardContentClassName="hfn-px-4 hfn-pb-10 hfn-text-normal"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Tokens;
