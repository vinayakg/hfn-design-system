import React from 'react';
import { HFNCard } from '@/index';
import { layoutsData } from '../data/layouts.data';
import { Breadcrumb } from '@/components/core/breadcrumb';

function Layouts() {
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
      title: 'Layouts',
    },
  ];
  return (
    <div className="hfn-container-lg hfn-my-6">
      <Breadcrumb className="hfn-my-6" items={breadCrumbItems} />
      <div className="hfn-my-6">
        <h3 className="hfn-h3">Layouts</h3>
        <p className="hfn-display-3-sm border-b py-4 hfn-mb-16">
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
                  className="hfn-p-4"
                  contentPosition="bottom"
                  description={<p>{layout?.description}</p>}
                  imageAlt={layout?.imageAlt}
                  imageSrc={layout?.imageSrc}
                  title={layout?.title}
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

export default Layouts;
