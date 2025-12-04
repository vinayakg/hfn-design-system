import React from 'react';
import { HFNCard } from '@/index';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { inspirationsData } from '../data/inspirations.data';

function Inspirations() {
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
      title: 'Inspiration',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Inspiration</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          Explore templates developed by consuming HFN design system components,
          blocks, layouts and css framework.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {inspirationsData.map((inspiration) => (
            <div
              key={inspiration?.id}
              className="grid-col-12 grid-col-md-6 grid-col-lg-4"
            >
              <a
                target="_blank"
                href={inspiration?.route}
                className="block w-full"
              >
                <HFNCard
                  className="hfn-p-4 shadow hover:!shadow-lg mb-6"
                  style={{ maxWidth: '100%' }}
                  contentPosition="bottom"
                  imageAlt={inspiration?.imageAlt}
                  imageSrc={inspiration?.imageSrc}
                  title={inspiration?.title}
                  cardContentClassName="hfn-px-4 hfn-pb-1"
                  width="6000px"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Inspirations;
