import React from 'react';
import { HFNButton, HFNIcon } from '@/index';
import * as RadixDialog from '@radix-ui/react-dialog';
import { MODAL_Z_INDEX, OVERLAY_Z_INDEX } from '@/app/const';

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
  modalWidth?: string;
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
  modalWidth,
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
          iconPosition="right"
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
            className="
              absolute
              top-1/2 left-1/2
              -translate-x-1/2 -translate-y-1/2
              h-12 w-12
              rounded-full
              bg-gray-500/70
              flex items-center justify-center
              pointer-events-none
              overflow-hidden
              text-center
              hfn-pl-1
            "
          >
            <HFNIcon name="play" size={24} color="#fff" />
          </div>
        </div>
      )}
      <RadixDialog.Root open={modalOpen} onOpenChange={setModalOpen}>
        <RadixDialog.Portal>
          <RadixDialog.Overlay
            className={`fixed inset-0 bg-black/50 z-${OVERLAY_Z_INDEX}`}
          />

          <RadixDialog.Content
            style={{ width: modalWidth ?? '90%' } as React.CSSProperties}
            className={`
                  fixed top-1/2 left-1/2
                  px-4 pb-4
                  bg-white rounded-lg
                  shadow-lg
                  transform -translate-x-1/2 -translate-y-1/2
                  focus:outline-none
                  z-${MODAL_Z_INDEX}
                `}
          >
            {customModalHeader ? (
              customModalHeader
            ) : (
              <RadixDialog.Title asChild>
                <div className="flex items-center justify-between py-3 w-full font-medium text-[16px]">
                  <div className={'flex items-center gap-2'}>{videoTitle}</div>

                  <RadixDialog.Close asChild>
                    <button
                      aria-label="Close"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 focus:outline-none cursor-pointer"
                    >
                      <HFNIcon name="x" size={16} color="currentColor" />
                    </button>
                  </RadixDialog.Close>
                </div>
              </RadixDialog.Title>
            )}

            {/* CONTENT */}
            <RadixDialog.Description asChild>
              <div className="text-sm hfn-text-normal">
                <iframe
                  ref={videoRef}
                  title={videoTitle}
                  width="100%"
                  height="400"
                  src={getEmbedUrl(videoType, src)}
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="rounded"
                />
              </div>
            </RadixDialog.Description>
          </RadixDialog.Content>
        </RadixDialog.Portal>
      </RadixDialog.Root>
    </div>
  );
};

export default Video;

Video.displayName = 'HFNVideo';
