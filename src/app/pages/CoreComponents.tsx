import React from 'react';
import { HFNCard } from '@/index';
import { coreData } from '../data/core-components.data';
import { Breadcrumb } from '@/components/core/breadcrumb';
function CoreComponents() {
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
      title: 'Core Components',
    },
  ];
  return (
    <div className="hfn-container-lg hfn-my-6">
      <Breadcrumb className="hfn-my-6" items={breadCrumbItems} />
      <div className="hfn-my-6">
        <h3 className="hfn-h3">Core Components</h3>
        <p className="hfn-display-3-sm border-b py-4 hfn-mb-16">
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
                  className="hfn-p-2"
                  contentPosition="bottom"
                  description={<p>{data?.description}</p>}
                  imageAlt={data?.imageAlt}
                  imageSrc={data?.imageSrc}
                  title={data?.title}
                  width="230px"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CoreComponents;
