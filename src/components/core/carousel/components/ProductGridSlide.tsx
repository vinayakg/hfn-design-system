import * as React from 'react';

import type { ProductGridSlide } from '../types';

const ProductGridSlideComponent: React.FC<{ slide: ProductGridSlide }> = ({
  slide,
}) => {
  const [imageError, setImageError] = React.useState(false);

  const renderStars = (score: number) => {
    const fullStars = Math.floor(score);
    const hasHalfStar = score % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div
        className="flex items-center gap-0.5 justify-center"
        style={{ lineHeight: 1 }}
      >
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={`full-${i}`} className="text-yellow-400 text-base">
            ★
          </span>
        ))}
        {hasHalfStar && <span className="text-yellow-400 text-base">☆</span>}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300 text-base">
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div
      className="flex flex-col justify-between"
      style={{
        height: '520px',
        padding: '24px',
        borderRadius: '12px',
        background: '#FFF6F4',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      }}
      role="group"
      aria-roledescription="product card"
    >
      <div
        className="flex items-center justify-center flex-shrink-0"
        style={{
          height: '160px',
          width: '100%',
          marginBottom: '16px',
        }}
      >
        {imageError || !slide.coverImage?.src ? (
          <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
            <span className="text-gray-400 text-4xl">📦</span>
          </div>
        ) : (
          <img
            src={slide.coverImage.src}
            alt={slide.coverImage.alt || slide.title}
            className="block"
            style={{
              maxHeight: '160px',
              maxWidth: '80%',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
            }}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <h3
        className="text-gray-900 text-center"
        style={{
          fontWeight: 600,
          fontSize: '16px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginBottom: '4px',
        }}
      >
        {slide.title}
      </h3>

      {slide.rating && (
        <div
          className="flex flex-col items-center"
          style={{
            gap: '4px',
            marginBottom: '12px',
          }}
        >
          {renderStars(slide.rating.score)}
          {slide.rating.count && (
            <p
              className="text-center"
              style={{
                fontSize: '12px',
                color: '#666',
              }}
            >
              ({slide.rating.count} reviews)
            </p>
          )}
        </div>
      )}

      {slide.description && (
        <p
          className="text-gray-800 flex-1"
          style={{
            fontSize: '14px',
            lineHeight: 1.5,
            color: '#444',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            marginBottom: '20px',
          }}
        >
          {slide.description}
        </p>
      )}

      {slide.learnMoreUrl && (
        <a
          href={slide.learnMoreUrl}
          className="inline-block text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 self-center"
          style={{
            padding: '8px 20px',
            borderRadius: '10px',
            border: '2px solid #FF7A1A',
            background: '#fff',
            color: '#FF7A1A',
            fontSize: '14px',
            width: '100%',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 122, 26, 0.06)';
            e.currentTarget.style.boxShadow =
              '0 2px 10px rgba(255, 122, 26, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.boxShadow = 'none';
          }}
          aria-label={`Learn more about ${slide.title}`}
        >
          Learn More
        </a>
      )}
    </div>
  );
};

export default ProductGridSlideComponent;
