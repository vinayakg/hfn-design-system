import React from 'react';
import { HFNCard } from '@/index';
import { Breadcrumb } from '@/components/core/breadcrumb';
import { blocksData } from '../data/blocks.data';

function Blocks() {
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
      title: 'Blocks',
    },
  ];
  return (
    <div className="hfn-container-lg hfn-my-6">
      <Breadcrumb className="hfn-my-6" items={breadCrumbItems} />
      <div className="hfn-my-4">
        <h3 className="hfn-h3">Blocks</h3>
        <p className="hfn-display-3-sm border-b py-4 hfn-mb-16">
          Reusable content sections or layout modules that help structure pages
          consistently across the application.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {blocksData?.map((block) => (
            <div key={block?.id} className="grid-col-12 grid-col-md-3">
              <a target="_blank" href={block?.route}>
                <HFNCard
                  className="hfn-p-4"
                  contentPosition="bottom"
                  description={<p>{block?.description}</p>}
                  imageAlt={block?.imageAlt}
                  imageSrc={block?.imageSrc}
                  title={block?.title}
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

export default Blocks;
