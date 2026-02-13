import { HFNButton, HFNIcon, HFNModal } from '@/index';
import React from 'react';

export type VideoProps = {
  displayType: 'button' | 'thumbnails';
  thumbnailsUrl?: string;
  buttonText?: string;
  videoTitle: string;
  videoType: 'youtube' | 'vimeo';
  src: string;
  videoRef: React.RefObject<HTMLIFrameElement> | null;
  customModalHeader: React.ReactNode | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const getEmbedUrl = (videoType: VideoProps['videoType'], src: string) => {
  if (videoType === 'youtube') {
    return `https://www.youtube.com/embed/${src}`;
  }
  return `https://player.vimeo.com/video/${src}`;
};

export const Video: React.FC<VideoProps> = ({
  displayType,
  thumbnailsUrl,
  buttonText,
  videoTitle,
  videoType,
  src,
  videoRef,
  customModalHeader,
  open,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = React.useState(false);

  const isControlled = typeof open === 'boolean';
  const modalOpen = isControlled ? open : internalOpen;

  const setModalOpen = (value: boolean) => {
    if (!isControlled) {
      setInternalOpen(value);
    }
    onOpenChange?.(value);
  };

  return (
    <div>
      <h3 className="hfn-h3 hfn-mb-4">{videoTitle}</h3>

      {!open && displayType === 'button' && (
        <HFNButton
          color="auto"
          iconName="play-circle"
          iconPosition="left"
          label={buttonText}
          onClick={() => {
            setModalOpen(true);
          }}
          size="md"
          variant="solid"
        />
      )}

      {!open && displayType === 'thumbnails' && thumbnailsUrl && (
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            maxWidth: 480,
            cursor: 'pointer',
          }}
          onClick={() => setModalOpen(true)}
        >
          <img
            src={thumbnailsUrl}
            alt={videoTitle}
            style={{ display: 'block', width: '100%' }}
            className="rounded"
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
          >
            <HFNIcon name="play" size={32} color="#fff" />
          </div>
        </div>
      )}

      <HFNModal
        icon="youtube"
        open={modalOpen}
        onClose={onOpenChange ? () => onOpenChange(false) : undefined}
        onOpenChange={setModalOpen}
        title={videoTitle}
        defaultHeader={false}
        children={
          <div className="hfn-pl-4 hfn pr-4 hfn-pb-6">
            {customModalHeader ? (
              customModalHeader
            ) : (
              <div className="hfn-py-4 flex justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="hfn-h4">{videoTitle}</h2>
                </div>

                <span
                  className="cursor-pointer"
                  onClick={onOpenChange ? () => onOpenChange(false) : undefined}
                >
                  <HFNIcon name="x" size={18} color="#000" />
                </span>
              </div>
            )}

            <iframe
              ref={videoRef}
              title={videoTitle}
              width="100%"
              height="200"
              src={getEmbedUrl(videoType, src)}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="rounded"
            />
          </div>
        }
      />
    </div>
  );
};

export default Video;

Video.displayName = 'HFNVideo';
