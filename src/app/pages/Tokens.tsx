import React from 'react';
import { HFNCard } from '@/index';
import { tokensData } from '../data/tokens.data';
import { Breadcrumb } from '@/components/core/breadcrumb';

function Tokens() {
  const breadCrumbItems = [
    {
      href: '/',
      icon: 'home',
      iconSize: 18,
      title: 'Home',
    },
    {
      active: true,
      icon: '',
      iconSize: 18,
      title: 'Tokens',
    },
  ];

  return (
    <div className="hfn-container-lg hfn-my-6">
      <Breadcrumb className="hfn-my-6" items={breadCrumbItems} />
      <div className="hfn-my-6">
        <h3 className="hfn-h3">Tokens</h3>
        <p className="hfn-display-3-sm border-b py-4 hfn-mb-16">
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
                  className="hfn-p-4"
                  contentPosition="bottom"
                  description={<p>{token?.description}</p>}
                  imageAlt={token?.imageAlt}
                  imageSrc={token?.imageSrc}
                  title={token?.title}
                  width="300px"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tokens;
