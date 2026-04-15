import React, { FC } from 'react';

export type GridItem = {
  id: number | string;
  icon: string;
  /** For principles layout */
  title?: string;
  /** For both layouts */
  description?: string;
  /** For statistics layout */
  value?: string;
  /** For statistics layout */
  label?: string;
};

export type PrinciplesGridProps = {
  items: GridItem[];
  /**
   * Layout variant
   * - `principles`: 4-column grid with borders (default)
   * - `statistics`: horizontal stats strip layout
   */
  variant?: 'principles' | 'statistics';
  sectionTitle?: string;
  sectionDescription?: string;
  /** Optional extra class for outer section */
  className?: string;
  /** Optional bottom note text for statistics layout */
  bottomNote?: string;
  contentPosition?: 'center' | 'left';
};

export const PrinciplesGrid: FC<PrinciplesGridProps> = ({
  items,
  variant = 'principles',
  sectionTitle = 'Our Principles',
  sectionDescription = 'Guided by the values of Heartfulness, We Help Aspiring Champions to Achieve Their Dreams',
  className = '',
  bottomNote,
  contentPosition = 'left',
}: PrinciplesGridProps) => {
  if (!items || items.length === 0) return null;

  if (variant === 'statistics') {
    return (
      <section
        className={`z-10 relative hfn-container-xl mx-auto hfn-mt-0 lg:hfn-mt-10 hfn-px-[5%] ${className}`}
      >
        <div className="border hfn-border-stroke-subtle text-card-foreground bg-white rounded-none lg:rounded-[8px] hfn-shadow-lg">
          <div className="hfn-p-4 hfn-container-flex">
            <div className="hfn-row justify-between items-start relative">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className={`${items?.length - 1 === index && items?.length % 2 === 1 ? `col-12 col-md-2` : `col-6 col-md-2`} hfn-my-2 items-center justify-center text-center hfn-px-4 hfn-pt-4 ${
                    index > 0 ? 'border-l hfn-border-stroke-subtle' : ''
                  }`}
                >
                  <div className="flex justify-center hfn-mb-4">
                    <img
                      alt={item.label || item.title || ''}
                      loading="lazy"
                      width="40"
                      height="40"
                      src={item.icon}
                    />
                  </div>
                  {item.value && (
                    <div className="text-3xl hfn-m-3 text-black font-bold">
                      {item.value}
                    </div>
                  )}
                  {(item.label || item.title) && (
                    <div className="hfn-caption font-semibold text-black uppercase">
                      {item.label || item.title}
                    </div>
                  )}
                  {item.description && (
                    <div className="hfn-display-3 font-publicSans text-gray-600 hfn-mt-3">
                      <p>{item.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {bottomNote && (
              <div className="hfn-mt-4 hfn-pt-4 border-t hfn-border-stroke-subtle">
                <p className="text-sm text-gray-500 text-center">
                  {bottomNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Principles layout (default)
  return (
    <section
      className={`sm:hfn-pb-8 md:hfn-pb-12 hfn-py-8 md:hfn-py-12 hfn-px-5 rounded bg-[#F9FCFE] ${className}`}
    >
      <div className="hfn-container-xl mx-auto">
        <p className="sm:text-[32px] text-[24px] font-[700] hfn-mb-4 hfn-mt-8 text-center">
          {sectionTitle}
        </p>
        {sectionDescription && (
          <p className="text-center hfn-grey-300 hfn-mb-6 font-publicSans">
            {sectionDescription}
          </p>
        )}
        <div className="hfn-container-grid">
          <div className="md:rounded-xl overflow-hidden box-border border hfn-border-stroke-subtle grid grid-cols-12 m-0 gap-0 p-0">
            {items.map((item, index) => {
              const isLastInRow = (index + 1) % 4 === 0;
              const isFirstInRow = index % 4 === 0;
              const totalRows = Math.ceil(items.length / 4);
              const currentRow = Math.floor(index / 4);
              const isInLastRow = currentRow === totalRows - 1;

              return (
                <div
                  key={item.id}
                  className={`hfn-grid-col-12 hfn-grid-col-sm-6 hfn-grid-col-md-3 bg-white flex flex-col ${contentPosition === 'center' ? 'items-center' : 'items-left'} box-border m-0 hfn-py-6 hfn-px-4 ${
                    currentRow === 0 ? '' : 'border-t hfn-border-stroke-subtle'
                  } ${isLastInRow ? '' : 'border-r hfn-border-stroke-subtle'} ${
                    isInLastRow ? '' : 'border-b hfn-border-stroke-subtle'
                  } ${isFirstInRow ? '' : 'border-l hfn-border-stroke-subtle'}`}
                >
                  <div className="flex items-left hfn-py-2 justify-start hfn-mb-4">
                    <img
                      alt={item.title || ''}
                      loading="lazy"
                      width="30"
                      height="30"
                      className="opacity-70 hover:opacity-100 transition-opacity"
                      src={item.icon}
                    />
                  </div>
                  {item.title && (
                    <h3 className="font-publicSans hfn-grey-300 font-bold text-sm uppercase hfn-mb-3">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p
                      className={`text-sm hfn-grey-300 leading-[22px] ${contentPosition === 'center' ? 'text-center' : 'text-left'}`}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

PrinciplesGrid.displayName = 'HFNPrinciplesGrid';
