import React from 'react';
import { HFNCard } from '@/index';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { elementsData } from '../data/elements.data';

function Elements() {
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
      title: 'Elements',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Elements</h3>
        <p className="hfn-display-3-sm border-b py-4 mb-12">
          Basic building blocks of the interface, such as buttons, inputs, and
          icons, used to construct UI components.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {elementsData.map((element) => (
            <div key={element?.id} className="grid-col-12 grid-col-md-3">
              <a target="_blank" href={element?.route}>
                <HFNCard
                  className="shadow hover:!shadow-lg mb-6"
                  contentPosition="bottom"
                  description={element?.description}
                  imageAlt={element?.imageAlt}
                  imageSrc={element?.imageSrc}
                  title={element?.title}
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

export default Elements;
