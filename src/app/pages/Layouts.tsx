import React from 'react';
import { HFNCard } from '@/index';
import { layoutsData } from '../data/layouts.data';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';

function Layouts() {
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
      title: 'Layouts',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Layouts</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          Layout components and utilities provides a flexible way to structure
          contents and components in web page.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {layoutsData?.map((layout) => (
            <div key={layout?.id} className="hfn-grid-col-12 hfn-grid-col-md-4">
              <a target="_blank" href={`${storybookUrl}${layout?.route}`}>
                <HFNCard
                  className="shadow hover:!shadow-lg"
                  contentPosition="bottom"
                  description={layout?.description}
                  imageAlt={layout?.imageAlt}
                  imageSrc={layout?.imageSrc}
                  title={layout?.title}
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

export default Layouts;
