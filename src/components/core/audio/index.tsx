import { HFNButton, HFNModal } from '@/index';
import React, { forwardRef, useState } from 'react';

export type AudioProps = {
  title?: string;
  src: string;
  displayOnModal?: boolean;
  buttonText?: string;
  audioRef?: React.RefObject<HTMLAudioElement> | null;
};

export const Audio = forwardRef<HTMLAudioElement, AudioProps>(
  ({
    title,
    src,
    displayOnModal = false,
    buttonText = 'Play Audio',
    audioRef,
  }) => {
    const [openModal, setOpenModal] = useState(false);

    return (
      <div>
        {title && <h3 className="hfn-h3 hfn-mb-4">{title}</h3>}
        {!displayOnModal && (
          <audio
            ref={audioRef}
            src={src}
            controls={true}
            autoPlay={false}
            loop={false}
            preload="metadata"
          />
        )}
        {displayOnModal && (
          <HFNButton
            color="auto"
            iconName="play"
            iconPosition="right"
            label={buttonText}
            onClick={() => {
              setOpenModal(true);
            }}
            size="md"
            variant="solid"
          />
        )}
        {displayOnModal && (
          <HFNModal
            defaultHeader
            onClose={() => {
              setOpenModal(false);
            }}
            onOpenChange={() => setOpenModal(!openModal)}
            title={title}
            open={openModal}
            children={
              <div className="hfn-pl-4 hfn pr-4 hfn-pb-6">
                <audio
                  ref={audioRef}
                  src={src}
                  controls={true}
                  autoPlay={false}
                  loop={false}
                  preload="metadata"
                />
              </div>
            }
          />
        )}
      </div>
    );
  }
);

Audio.displayName = 'HFNAudio';

export default Audio;
