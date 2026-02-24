import React from 'react';
import { HFNCard } from '@/index';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { blocksData } from '../data/blocks.data';

function Blocks() {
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
      title: 'Blocks',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Blocks</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          Reusable content sections or layout modules that help structure pages
          consistently across the application.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {blocksData?.map((block) => {
            const desc = <p className="min-h-[60px]">{block?.description}</p>;
            return (
              <div
                key={block?.id}
                className="hfn-grid-col-12 hfn-grid-col-md-3 hfn-grid-col-sm-12 hfn-mx-2"
              >
                <a target="_blank" href={`${storybookUrl}${block?.route}`}>
                  <HFNCard
                    className="shadow hover:!shadow-lg mb-6 border border-solid border-[#e1e1e1] !bg-[#f1f1f1]"
                    contentPosition="bottom"
                    description={desc}
                    imageAlt={block?.imageAlt}
                    imageSrc={block?.imageSrc}
                    title={block?.title}
                    cardContentClassName="hfn-px-4 hfn-pb-10"
                  />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Blocks;
