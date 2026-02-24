import React from 'react';
import { HFNCard } from '@/index';
import { coreData } from '../data/core-components.data';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
function CoreComponents() {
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
      title: 'Components',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Components</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          Components are reusable building blocks that meet specific interaction
          needs. They combine to create intuitive user experiences.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {coreData?.map((data) => {
            const desc = <p className="min-h-[60px]">{data?.description}</p>;
            return (
              <div
                key={data?.id}
                className="hfn-grid-col-12 hfn-grid-col-md-3 hfn-grid-col-sm-12 hfn-mx-2]"
              >
                <a target="_blank" href={`${storybookUrl}${data?.route}`}>
                  <HFNCard
                    className="shadow hover:!shadow-lg mb-6 border border-solid border-[#e1e1e1] !bg-[#f8f8f8]"
                    contentPosition="bottom"
                    description={desc}
                    imageAlt={data?.imageAlt}
                    imageSrc={data?.imageSrc}
                    title={data?.title}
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

export default CoreComponents;
