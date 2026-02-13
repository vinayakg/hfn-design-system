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
  modalHeaderIcon: React.ReactNode | null;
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
  modalHeaderIcon = <HFNIcon name="play" size={32} color="currentColor" />,
}) => {
  const [open, setOpen] = React.useState(false);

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
            setOpen(true);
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
          onClick={() => setOpen(true)}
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
        onClose={() => {
          setOpen(false);
        }}
        onOpenChange={() => {}}
        title={videoTitle}
        open={open}
        defaultHeader={false}
        children={
          <div className="hfn-pl-4 hfn pr-4 hfn-pb-6">
            <div className="hfn-py-4 flex justify-between">
              <div className="flex items-center gap-2">
                {modalHeaderIcon ? modalHeaderIcon : ''}
                <h2 className="hfn-h4">{videoTitle}</h2>
              </div>

              <span className="cursor-pointer" onClick={() => setOpen(false)}>
                <HFNIcon name="x" size={18} color="#000" />
              </span>
            </div>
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
