import React from 'react';
import { HFNCard } from '@/index';
import { coreData } from '../data/core-components.data';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
function CoreComponents() {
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
      title: 'Components',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Components</h3>
        <p className="hfn-display-3-sm border-b py-4 mb-12">
          Build consistent and scalable UIs faster with our shared design
          components. These building blocks follow our internal design system to
          ensure reusability, clarity, and speed across all projects.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {coreData?.map((data) => (
            <div
              key={data?.id}
              className="grid-col-12 grid-col-md-3 grid-col-sm-12"
            >
              <a target="_blank" href={data?.route}>
                <HFNCard
                  className="shadow hover:!shadow-lg mb-6"
                  contentPosition="bottom"
                  description={data?.description}
                  imageAlt={data?.imageAlt}
                  imageSrc={data?.imageSrc}
                  title={data?.title}
                  width="230px"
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

export default CoreComponents;
