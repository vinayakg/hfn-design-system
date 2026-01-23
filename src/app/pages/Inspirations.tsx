import React from 'react';
import { Link } from 'react-router-dom';
import { HFNButton, HFNCard } from '@/index';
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
          Explore templates developed using HFN design system components,
          blocks, layouts and css framework.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {inspirationsData.map((inspiration) => (
            <div
              key={inspiration?.id}
              className="hfn-grid-col-12 hfn-grid-col-md-6 hfn-grid-col-lg-4"
            >
              <HFNCard
                className="hfn-p-4 shadow hover:!shadow-lg mb-6"
                style={{ maxWidth: '100%' }}
                contentPosition="bottom"
                imageAlt={inspiration?.imageAlt}
                imageSrc={inspiration?.imageSrc}
                title={inspiration?.title}
                description={
                  <div className="flex gap-2 hfn-mt-4 hfn-mb-2">
                    <a
                      target="_blank"
                      href={inspiration?.route}
                      className="flex-1"
                    >
                      <HFNButton
                        label="Desktop"
                        variant="outline"
                        className="w-full"
                        size="sm"
                      />
                    </a>

                    <Link
                      to={`/mobile-preview?url=${encodeURIComponent(inspiration?.route)}`}
                      className="flex-1"
                    >
                      <HFNButton
                        label="Mobile"
                        variant="outline"
                        className="w-full"
                        size="sm"
                      />
                    </Link>
                  </div>
                }
                cardContentClassName="hfn-px-4 hfn-pb-1"
                width="6000px"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Inspirations;
