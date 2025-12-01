import React from 'react';
import { HFNCard } from '@/index';
import { tokensData } from '../data/tokens.data';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';

function Tokens() {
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
        <p className="hfn-display-4-sm border-b py-4 mb-12">
          Enhance your development speed and maintain consistency with our
          shared UI components. Explore reusable building blocks designed to
          unify design and functionality across all projects.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {tokensData?.map((token) => (
            <div key={token?.id} className="grid-col-12 grid-col-md-4">
              <a target="_blank" href={token?.route}>
                <HFNCard
                  className="shadow hover:!shadow-lg"
                  contentPosition="bottom"
                  description={token?.description}
                  imageAlt={token?.imageAlt}
                  imageSrc={token?.imageSrc}
                  title={token?.title}
                  width="300px"
                  cardContentClassName="hfn-px-4 hfn-pb-10"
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
