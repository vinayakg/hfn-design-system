import { useEffect, useRef } from 'react';
import './style.scss';

export interface GalleryType {
  id: number;
  url: string;
  name: string;
  width?: number;
  height?: number;
}

export interface ImageGalleryProps {
  gallery: GalleryType[];
  visibleCount?: number;
  onClickRemainingImages?: () => void;
  onClickImage?: (img: GalleryType) => void;
}

export const ImageGallery = (props: ImageGalleryProps) => {
  const gridRef = useRef<HTMLDivElement | null>(null);

  const { gallery, visibleCount, onClickRemainingImages, onClickImage } = props;

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let iso;

    (async () => {
      const imagesLoaded = (await import('imagesloaded')).default;
      const Isotope = (await import('isotope-layout')).default;
      iso = new Isotope(grid, {
        itemSelector: '.item',
        percentPosition: true,
        masonry: {
          columnWidth: '.grid-sizer',
          gutter: 0,
        },
        transitionDuration: '0.35s',
      });

      imagesLoaded(grid).on('progress', () => {
        iso.layout();
      });
    })();

    return () => iso?.destroy();
  }, []);

  const visibleImages: GalleryType[] = gallery.slice(0, visibleCount);
  const remaining: number = Math.max(0, gallery.length - visibleCount);

  return (
    <section className="w-full px-4">
      <div ref={gridRef} className="isotope relative">
        <div className="grid-sizer" />

        {visibleImages.map((img: GalleryType, index: number) => {
          const isLast = index === visibleImages.length - 1 && remaining > 0;

          return (
            <div key={img.id} className="item">
              <div className="card">
                <img
                  src={img.url}
                  alt={img.name}
                  width={img.width}
                  height={img.height}
                  sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                  className="img"
                  onClick={onClickImage ? () => onClickImage(img) : undefined}
                />
                {isLast && (
                  <div
                    className="cursor-pointer"
                    onClick={
                      onClickRemainingImages
                        ? () => onClickRemainingImages()
                        : undefined
                    }
                  >
                    <div
                      className="absolute inset-0 bg-black/60 opacity-100 transition flex justify-center items-center rounded-xl"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(113,85,255,0.8), rgba(71,169,251,0.8))',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      <span className="hfn-semantic-white text-3xl font-bold">
                        +{remaining}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

ImageGallery.displayName = 'HFNImageGallery';
