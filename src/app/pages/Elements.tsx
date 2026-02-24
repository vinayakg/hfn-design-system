import React from 'react';
import { HFNCard } from '@/index';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { elementsData } from '../data/elements.data';

function Elements() {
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
      title: 'Elements',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Elements</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          A collection of input controls—such as text fields, checkboxes,
          radios, selects, and sliders—used to capture user data and support
          interactive form workflows.
        </p>
      </div>

      <div className="hfn-container-grid">
        <div className="hfn-row">
          {elementsData.map((element) => {
            const desc = <p className="min-h-[60px]">{element?.description}</p>;
            return (
              <div
                key={element?.id}
                className="hfn-grid-col-12 hfn-grid-col-md-3 hfn-mx-2"
              >
                <a target="_blank" href={`${storybookUrl}${element?.route}`}>
                  <HFNCard
                    className="shadow hover:!shadow-lg mb-6 border border-solid border-[#e1e1e1] !bg-[#f8f8f8]"
                    contentPosition="bottom"
                    description={desc}
                    imageAlt={element?.imageAlt}
                    imageSrc={element?.imageSrc}
                    title={element?.title}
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

export default Elements;
