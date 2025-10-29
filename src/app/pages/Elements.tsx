import React from 'react';
import { HFNCard } from '@/index';
import { Breadcrumb } from '@/components/core/breadcrumb';
import { elementsData } from '../data/elements.data';

function Elements() {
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
      title: 'Elements',
    },
  ];
  return (
    <div className="hfn-container-lg hfn-my-6">
      <Breadcrumb className="hfn-my-6" items={breadCrumbItems} />
      <div className="hfn-my-4">
        <h3 className="hfn-h3">Elements</h3>
        <p className="hfn-display-3-sm border-b py-4 hfn-mb-16">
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
                  className="hfn-p-4"
                  contentPosition="bottom"
                  description={<p>{element?.description}</p>}
                  imageAlt={element?.imageAlt}
                  imageSrc={element?.imageSrc}
                  title={element?.title}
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

export default Elements;
