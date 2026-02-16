import { HFNButton, HFNIcon, HFNModal } from '@/index';
import React, { forwardRef } from 'react';

export type AudioProps = {
  title?: string;
  src: string;
  displayOnModal?: boolean;
  buttonText?: string;
  audioRef?: React.RefObject<HTMLAudioElement> | null;
  customModalHeader?: React.ReactNode | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const Audio = forwardRef<HTMLAudioElement, AudioProps>(
  ({
    title,
    src,
    displayOnModal = false,
    buttonText = 'Play Audio',
    audioRef,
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
            iconName="headphones"
            iconPosition="right"
            label={buttonText}
            onClick={() => {
              setModalOpen(true);
            }}
            size="md"
            variant="solid"
          />
        )}
        {displayOnModal && (
          <HFNModal
            defaultHeader={false}
            onClose={() => {
              setModalOpen(false);
            }}
            onOpenChange={(open) => setModalOpen(open)}
            title={title}
            open={modalOpen}
            children={
              <div className="hfn-pl-4 hfn pr-4 hfn-pb-6">
                {customModalHeader ? (
                  customModalHeader
                ) : (
                  <div className="hfn-py-4 flex justify-between">
                    <div className="flex items-center gap-2">
                      <h2 className="hfn-h4">{title}</h2>
                    </div>

                    <span
                      className="cursor-pointer"
                      onClick={
                        onOpenChange ? () => onOpenChange(false) : undefined
                      }
                    >
                      <HFNIcon name="x" size={18} color="#000" />
                    </span>
                  </div>
                )}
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
