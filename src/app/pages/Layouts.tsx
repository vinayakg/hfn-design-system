import React from 'react';
import { HFNCard } from '@/index';
import { layoutsData } from '../data/layouts.data';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';

function Layouts() {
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
        <p className="hfn-display-3-sm border-b py-4 mb-12">
          Build consistent and scalable UIs faster with our shared design
          components. These building blocks follow our internal design system to
          ensure reusability, clarity, and speed across all projects.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {layoutsData?.map((layout) => (
            <div key={layout?.id} className="grid-col-12 grid-col-md-4">
              <a target="_blank" href={layout?.route}>
                <HFNCard
                  className="shadow hover:!shadow-lg"
                  contentPosition="bottom"
                  description={layout?.description}
                  imageAlt={layout?.imageAlt}
                  imageSrc={layout?.imageSrc}
                  title={layout?.title}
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

export default Layouts;
