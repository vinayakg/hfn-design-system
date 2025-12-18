import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { releaseData } from '@/data/releases';
import ReleaseNote from '../components/ReleaseNote';

function Release() {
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
      title: 'Releases',
    },
  ];

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="hfn-container-grid">
        <p className="hfn-h3">Releases</p>
        <p className="hfn-text-normal hfn-display-4-sm border-b py-4">
          Release notes includes new features, improvements, and bug fixes to
          enhance overall stability and user experience.
        </p>
        {releaseData?.map((release, idx) => (
          <div
            className={`hfn-py-4 ${idx < releaseData?.length - 1 ? `border-b` : ``} border-[var(--color-border)]`}
          >
            <ReleaseNote releaseData={release} recentRelease={idx === 0} />
          </div>
        ))}
      </div>
    </>
  );
}

export default Release;
